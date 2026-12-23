import AIMarkdown from '@ai-react-markdown/core';


import { formatCoefficient, formatRoot } from "../services/utils";
import { Solve } from '../styles/components'


export function SolutionContent ({ aTerm, bTerm, cTerm, solution, solveVisibility}) {
    if (!solution) return null;
    return (<Solve $visible={solveVisibility}>
        {solution.type === 'linear' && (
            <>
                <div>Так как a = 0, уравнение линейное:</div>
                <AIMarkdown
                    content={`$$${bTerm}x + (${cTerm}) = 0$$`}
                    fontSize="inherit"
                />
                <AIMarkdown
                    content={`$$x = -\\frac{${formatCoefficient(cTerm)}}{${formatCoefficient(bTerm)}} = ${formatRoot(solution.root)}$$`}
                    fontSize="inherit"
                />
            </>
        )}

        {solution.type === 'all-real' && (
            <div>Все действительные числа являются решениями.</div>
        )}

        {solution.type === 'no-roots' && (
            <div>Корней нет: уравнение сводится к ненулевому числу, равному нулю.</div>
        )}

        {solution.type === 'two-roots' && (
            <>
                <div>Шаг 1: вычисляем дискриминант.</div>
                <AIMarkdown
                    content={`$$D = b^2 - 4ac = (${bTerm})^2 - 4\\cdot(${aTerm})\\cdot(${cTerm}) = ${solution.discriminant}$$`}
                    fontSize="inherit"
                />
                <div>Шаг 2: так как D &gt; 0, уравнение имеет два действительных корня.</div>
                <AIMarkdown
                    content={`$$x_1 = \\frac{-b - \\sqrt{D}}{2a} = \\frac{-(${bTerm}) - \\sqrt{${solution.discriminant}}}{2\\cdot(${aTerm})} = ${formatRoot(solution.x1)}$$`}
                    fontSize="inherit"
                />
                <AIMarkdown
                    content={`$$x_2 = \\frac{-b + \\sqrt{D}}{2a} = \\frac{-(${bTerm}) + \\sqrt{${solution.discriminant}}}{2\\cdot(${aTerm})} = ${formatRoot(solution.x2)}$$`}
                    fontSize="inherit"
                />
            </>
        )}

        {solution.type === 'one-root' && (
            <>
                <div>Шаг 1: вычисляем дискриминант.</div>
                <AIMarkdown
                    content={`$$D = b^2 - 4ac = (${bTerm})^2 - 4\\cdot(${aTerm})\\cdot(${cTerm}) = 0$$`}
                    fontSize="inherit"
                />
                <div>Так как D = 0, корни равны.</div>
                <AIMarkdown
                    content={`$$x_1 = x_2 = -\\frac{b}{2a} = -\\frac{(${bTerm})}{2\\cdot(${aTerm})} = ${formatRoot(solution.root)}$$`}
                    fontSize="inherit"
                />
            </>
        )}

        {solution.type === 'no-real-roots' && (
            <>
                <div>Шаг 1: вычисляем дискриминант.</div>
                <AIMarkdown
                    content={`$$D = b^2 - 4ac = (${bTerm})^2 - 4\\cdot(${aTerm})\\cdot(${cTerm}) = ${solution.discriminant}$$`}
                    fontSize="inherit"
                />
                <div>Так как D &lt; 0, действительных корней нет.</div>
            </>
        )}
    </Solve>
    )
}