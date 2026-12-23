import { useState } from 'react';
import { getRandomWithPrecision } from 'use-rng';
import {
    clearEquationsFromLS,
    getEquationsFromLS,
    removeEquationFromLS,
    setEquationToLS,
} from './local_storage';
import { calculateEquationSolution } from './utils';

const TERM_LIMIT = 30;

const getRoots = (solution) => {
    switch (solution.type) {
        case 'all-real':
            return null;
        case 'linear':
        case 'one-root':
            return [solution.root];
        case 'two-roots':
            return [solution.x1, solution.x2];
        default:
            return [];
    }
};

export const useEquationGenerator = (onGenerated) => {
    const [equation, setEquation] = useState(null);
    const [generateButtonRippling, setGenerateButtonRippling] = useState(false);

    const generateEquation = async () => {
        const seedPair = {
            clientSeed: crypto.randomUUID(),
            serverSeed: crypto.randomUUID(),
        };
        const [aTerm, bTerm, cTerm] = await Promise.all(
            [0, 1, 2].map((nonce) =>
                getRandomWithPrecision(
                    { ...seedPair, nonce },
                    -TERM_LIMIT,
                    TERM_LIMIT,
                    0
                )
            )
        );
        const solution = calculateEquationSolution(aTerm, bTerm, cTerm);

        setEquation({ aTerm, bTerm, cTerm, solution });
        if (onGenerated != null) {
            onGenerated(aTerm, bTerm, cTerm, solution);
        };
    };

    const handleGenerateButtonClick = async (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
        setGenerateButtonRippling(true);
        setTimeout(() => setGenerateButtonRippling(false), 600);
        await generateEquation();
    };

    return {
        aTerm: equation?.aTerm,
        bTerm: equation?.bTerm,
        cTerm: equation?.cTerm,
        solution: equation?.solution ?? null,
        generateButtonRippling,
        handleGenerateButtonClick,
    };
};

export const useVisibility = () => {
    const [visible, setVisible] = useState(false);
    const [buttonRippling, setButtonRippling] = useState(false);

    const handleVisibilityToggle = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
        setButtonRippling(true);
        setTimeout(() => setButtonRippling(false), 600);
        setVisible((current) => !current);
    };

    return {
        visible,
        buttonRippling,
        handleVisibilityToggle,
    };
};

export const useEquationHistory = () => {
    const [history, setHistory] = useState(getEquationsFromLS);

    const addEquation = (a, b, c, solution) => {
        setEquationToLS(a, b, c, solution.type, getRoots(solution));
        setHistory(getEquationsFromLS());
    };

    const removeEquation = (id) => {
        removeEquationFromLS(id);
        setHistory(getEquationsFromLS());
    };

    const clearHistory = () => {
        clearEquationsFromLS();
        setHistory([]);
    };

    return { history, addEquation, removeEquation, clearHistory };
};

export const useEquation = () => {
    const equationHistory = useEquationHistory();
    const generator = useEquationGenerator(equationHistory.addEquation);
    const solveVisibility = useVisibility();
    const historyVisibility = useVisibility();

    return {
        ...generator,
        ...equationHistory,
        solveVisibility: solveVisibility.visible,
        solveVisibilityButtonRippling: solveVisibility.buttonRippling,
        handleSolveVisibilityToggle: solveVisibility.handleVisibilityToggle,
        historyVisibility: historyVisibility.visible,
        historyVisibilityButtonRippling: historyVisibility.buttonRippling,
        handleHistoryVisibilityToggle: historyVisibility.handleVisibilityToggle,
    };
};
