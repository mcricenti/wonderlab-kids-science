/**
 * "Answer before you see choices": helpers for the from-memory step that comes before
 * a question's choices appear.
 */

/** Thinking time before a child can ask for the choices, so they try to remember first. */
export const THINK_MS: number = 3000;

const FILLER = new Set(
  (
    'a an the of in on at to by for from and or with is are was be it its they them their you your my our we ' +
    'about around roughly nearly almost over more than least up only just mostly really very that this so ' +
    'because mount much us lot some'
  ).split(' ')
);

const NUMBER_WORDS: Record<string, string> = {
  zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8',
  nine: '9', ten: '10', eleven: '11', twelve: '12', twenty: '20', thirty: '30', once: '1', twice: '2',
};

/** Words that flip or change an answer, so a typed answer with one needs a closer look. */
const TURNS_IT_AROUND = ['not', 'no', 'never', 'dont', 'isnt', 'less', 'under', 'below', 'fewer'];

function stem(word: string): string {
  if (/^\d/.test(word) || word.length < 4) return word;
  if (word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

/** Splits text into lower-case words, with number words as digits. Keeps "8,800" as 8800. */
function words(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .replace(/(\d),(?=\d{3})/g, '$1')
    .replace(/(\d)([a-z%])/g, '$1 $2')
    .replace(/%/g, ' percent ')
    .replace(/[^a-z0-9.]+/g, ' ')
    .replace(/\.(?!\d)/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => NUMBER_WORDS[w] ?? w);
}

const keyWords = (text: string) => [...new Set(words(text).filter((w) => !FILLER.has(w)).map(stem))];

/** Edits (add, drop, change, or swap two neighbors) between two words, for forgiving spelling. */
function editDistance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

function soundsLike(typed: string, target: string): boolean {
  if (typed === target) return true;
  if (/^\d/.test(target) || target.length < 5) return false;
  return editDistance(typed, target) <= (target.length >= 8 ? 2 : 1);
}

const covers = (typed: string[], key: string[], same: (a: string, b: string) => boolean) =>
  key.length > 0 && key.every((k) => typed.some((t) => same(t, k)));

/** "Windpipe (Trachea)" can be answered with either name. */
function accepted(answer: string): string[][] {
  const inside = /^(.*?)\((.+?)\)(.*)$/.exec(answer);
  const versions = inside ? [`${inside[1]} ${inside[3]}`, inside[2]] : [answer];
  return versions.map(keyWords).filter((k) => k.length > 0);
}

/**
 * "How many bones...?" already says what is being counted, so "206" is as good as "206 bones".
 * "How long...?" doesn't: "8" could mean minutes or hours, so the unit still has to be there.
 */
function numberIsEnough(typedKeys: string[], key: string[], question: string): boolean {
  const counted = /\bhow many\b(.*)/is.exec(question);
  if (!counted || typedKeys.length !== 1 || !/^\d/.test(typedKeys[0])) return false;
  const named = keyWords(counted[1]);
  return key.includes(typedKeys[0]) && key.every((k) => k === typedKeys[0] || (!/^\d/.test(k) && named.includes(k)));
}

/**
 * True only when a typed answer is clearly right. Anything else (a long "why" answer, a
 * different wording, a mix of right and wrong) is left for the child to compare with the
 * choices, so a good answer is never marked wrong.
 */
export function isClearlyRight(typed: string, answer: string, wrongAnswers: string[], question = ''): boolean {
  const typedWords = words(typed);
  const typedKeys = keyWords(typed);
  if (typedKeys.length === 0) return false;

  const answerWords = words(answer);
  if (TURNS_IT_AROUND.some((w) => typedWords.includes(w) && !answerWords.includes(w))) return false;

  const keys = accepted(answer).filter((k) => k.length <= 4);
  if (!keys.some((k) => covers(typedKeys, k, soundsLike) || numberIsEnough(typedKeys, k, question))) return false;

  // Same words in a different order ("Sun, Moon, Earth"): only the choices can settle it.
  const asSet = (text: string) => keyWords(text).sort().join(' ');
  if (wrongAnswers.some((wrong) => asSet(wrong) === asSet(answer))) return false;

  // Naming a wrong choice too ("veins or arteries") isn't a clear answer. A wrong choice
  // made only of the right answer's own words can't be told apart this way, so skip it.
  const right = new Set(accepted(answer).flat());
  return !wrongAnswers.some((wrong) => {
    const wrongOnly = keyWords(wrong).filter((k) => !right.has(k));
    return wrongOnly.length > 0 && covers(typedKeys, wrongOnly, (a, b) => a === b);
  });
}
