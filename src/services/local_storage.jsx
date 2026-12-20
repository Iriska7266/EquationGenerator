const STORAGE_KEY = 'equation-history';

const SOLUTION_TYPES = new Set([
    'linear',
    'all-real',
    'no-roots',
    'two-roots',
    'one-root',
    'no-real-roots',
]);

const MAX_HISTORY_SIZE = 10;

export const getEquationsFromLS = () => {
    const storedHistory = localStorage.getItem(STORAGE_KEY);

    if (storedHistory === null) {
        return [];
    }

    const history = JSON.parse(storedHistory);

    if (!Array.isArray(history)) {
        throw new Error('Stored equation history must be an array.');
    }

    return history;
};

export const setEquationToLS = (a, b, c, eqType, roots) => {
    if (![a, b, c].every(Number.isFinite)) {
        throw new TypeError('Equation coefficients must be finite numbers.');
    }

    if (!SOLUTION_TYPES.has(eqType)) {
        throw new TypeError(`Unsupported equation solution type: ${eqType}`);
    }

    if (roots !== null && (!Array.isArray(roots) || !roots.every(Number.isFinite))) {
        throw new TypeError('Roots must be an array of finite numbers or null.');
    }

    const expectedRootCount = {
        linear: 1,
        'all-real': null,
        'no-roots': 0,
        'two-roots': 2,
        'one-root': 1,
        'no-real-roots': 0,
    }[eqType];

    if (
        (expectedRootCount === null && roots !== null) ||
        (expectedRootCount !== null && (!Array.isArray(roots) || roots.length !== expectedRootCount))
    ) {
        throw new TypeError(`Roots do not match equation solution type: ${eqType}`);
    }

    const entry = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        coefficients: { a, b, c },
        solution: { type: eqType, roots },
    };

    const updatedHistory = [entry, ...getEquationsFromLS()].slice(0, MAX_HISTORY_SIZE);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));

    return entry;
};


export const removeEquationFromLS = (id) => {
    if ((typeof id !== 'string' && typeof id !== 'number') || String(id).length === 0) {
        throw new TypeError('Equation id must be a non-empty string or number.');
    }

    const history = getEquationsFromLS();
    const updatedHistory = history.filter((entry) => String(entry.id) !== String(id));

    if (updatedHistory.length !== history.length) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    }
};

export const clearEquationsFromLS = () => {
    localStorage.removeItem(STORAGE_KEY);
};
