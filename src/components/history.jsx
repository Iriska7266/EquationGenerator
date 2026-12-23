import {HistoryRow, EquationRow, AnswerRow} from '../styles/components'
import AIMarkdown from '@ai-react-markdown/core';
import { formatRoot } from '../services/utils';


function getEquationRow({id, coefficients: { a, b, c }, solution}) {
    const answer = solution.roots === null
                        ? 'x\\in\\reals'
                        : solution.roots.length === 0
                            ? '\\text{Корней нет}'
                            : solution.roots
                                .map((root, index) => `x_{${index + 1}}=${formatRoot(root)}`)
                                .join(', ');

    return (
        <HistoryRow key={id}>
            <EquationRow>
                <AIMarkdown
                    content={`$$${a}x^2${b >= 0 ? '+' : ''}${b}x${c >= 0 ? '+' : ''}${c}=0$$`}
                    fontSize="inherit"
                />
            </EquationRow>
            <AnswerRow>
                <AIMarkdown content={`$$${answer}$$`} fontSize="inherit" />
            </AnswerRow>
        </HistoryRow>
    );
}


export function EquationHistoryContent({ history }) {
    return (
        <div>
            {history.length === 0 ? (
                <div>История пока пуста</div>
            ) : (
                history.map(getEquationRow)
            )}
        </div>
    )
};