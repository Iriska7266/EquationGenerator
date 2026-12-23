export const formatRoot = (root) => Number(root.toFixed(4)).toString();
export const formatCoefficient = (value) => value < 0 ? `(${value})` : `${value}`;


export const calculateEquationSolution = (a, b, c) => {
    if (a === 0) {
        if (b === 0) {
            return { type: c === 0 ? 'all-real' : 'no-roots' };
        }

        return { type: 'linear', root: -c / b };
    }

    const discriminant = b ** 2 - 4 * a * c;

    if (discriminant > 0) {
        return {
            type: 'two-roots',
            discriminant,
            x1: (-b - Math.sqrt(discriminant)) / (2 * a),
            x2: (-b + Math.sqrt(discriminant)) / (2 * a),
        };
    }

    if (discriminant === 0) {
        return {
            type: 'one-root',
            discriminant,
            root: -b / (2 * a),
        };
    }

    return { type: 'no-real-roots', discriminant };
};