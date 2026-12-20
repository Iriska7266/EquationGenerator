import homeIcon from './assets/svg/home-icon.svg'
import diceIcon from './assets/svg/dice-icon.svg'
import starsIcon from './assets/svg/stars-icon.svg'
import eyeIcon from './assets/svg/eye.svg'
import eyeSlashedIcon from './assets/svg/eye-slash.svg'

import { useEquation } from './services/use_equation'
import * as S from './styles/components'

import '@ai-react-markdown/core/typography/default.css';
import 'katex/dist/katex.min.css';
import AIMarkdown from '@ai-react-markdown/core';


const formatRoot = (root) => Number(root.toFixed(4)).toString();
const formatCoefficient = (value) => value < 0 ? `(${value})` : `${value}`;


function GeneratorPage () {
    const {
        aTerm,
        bTerm,
        cTerm,
        solution,
        generateButtonRippling,
        handleGenerateButtonClick,
        solveVisibility,
        solveVisibilityButtonRippling,
        handleSolveVisibilityToggle,
        history,
        historyVisibility,
        historyVisibilityButtonRippling,
        handleHistoryVisibilityToggle,
    } = useEquation();

    return (
        <S.Window>
            <S.NavBar>
                <S.InactiveNavButton>
                    <S.InactiveIcon src={homeIcon}></S.InactiveIcon>

                    <S.InactiveNavLabel>Домой</S.InactiveNavLabel>
                </S.InactiveNavButton>

                {/* ==================================================== */}

                <S.ActiveNavButton>
                    <S.ActiveIcon src={diceIcon}></S.ActiveIcon>

                    <S.ActiveNavLabel>Генератор</S.ActiveNavLabel>
                </S.ActiveNavButton>

                {/* ==================================================== */}

                <S.InactiveNavButton>
                    <S.InactiveIcon src={starsIcon}></S.InactiveIcon>

                    <S.InactiveNavLabel>Решатель</S.InactiveNavLabel>
                </S.InactiveNavButton>
            </S.NavBar>
            
            {/* ==================================================== */}
            
            <S.WorkSpace>
                <S.EquationArea>
                    <S.GenerateEquationButton
                        className={generateButtonRippling ? 'ripple' : ''}
                        onClick={handleGenerateButtonClick}
                    >
                        Сгенерировать!
                    </S.GenerateEquationButton>

                    <S.EquationField>
                        <S.NumberCell>{aTerm}</S.NumberCell>
                        <AIMarkdown content='$*X^2$' fontSize="inherit" />
                        <S.NumberCell>{bTerm >= 0 ? "+" : ""}{bTerm}</S.NumberCell>
                        <AIMarkdown content='$*X$' fontSize="inherit" />
                        <S.NumberCell >{cTerm >= 0 ? "+" : ""}{cTerm}</S.NumberCell>
                        <AIMarkdown content='= 0' fontSize="inherit" />
                    </S.EquationField>
                </S.EquationArea>

                {/* =================  Solve  ================= */}
                
                <S.Block>
                    <S.SolveArea>
                        <S.SolveHeader>
                            <div></div>
                            <S.SubTitle>Решение</S.SubTitle>
                            <S.ToggleVisibilityButton
                                className={solveVisibilityButtonRippling ? 'ripple' : ''}
                                onClick={solution === null ? undefined : handleSolveVisibilityToggle}
                            >
                                <S.ToggleVisibilityIcon src={solveVisibility ?  eyeSlashedIcon : eyeIcon}></S.ToggleVisibilityIcon>
                                <S.ToggleVisibilityLabel>{solveVisibility ? "Скрыть": "Показать"}</S.ToggleVisibilityLabel>
                            </S.ToggleVisibilityButton>
                        </S.SolveHeader>

                        <S.SolveBlocks>
                            <S.SolveBlock>
                                <S.SolveLabel>Через дискриминант</S.SolveLabel>

                                {solution && (
                                    <S.Solve $visible={solveVisibility}>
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
                                    </S.Solve>
                                )}
                            </S.SolveBlock>
                        </S.SolveBlocks>

                    </S.SolveArea>
                </S.Block>
                
                {/* =================  History  ================= */}

                <S.Block>
                    <S.SolveHeader>
                        <div></div>
                        <S.SubTitle>История</S.SubTitle>
                        <S.ToggleVisibilityButton
                                className={historyVisibilityButtonRippling ? 'ripple' : ''}
                                onClick={handleHistoryVisibilityToggle}
                            >
                                <S.ToggleVisibilityIcon src={historyVisibility ?  eyeSlashedIcon : eyeIcon}></S.ToggleVisibilityIcon>
                                <S.ToggleVisibilityLabel>{historyVisibility ? "Скрыть": "Показать"}</S.ToggleVisibilityLabel>
                        </S.ToggleVisibilityButton>
                    </S.SolveHeader>
                    
                    <S.HistoryContent $visible={historyVisibility}>
                        <div id="equation-history-content">
                            {history.length === 0 ? (
                                <div>История пока пуста</div>
                            ) : (
                                history.map(({ id, coefficients: { a, b, c }, solution }) => {
                                    const answer = solution.roots === null
                                        ? 'x\\in\\mathbb{R}'
                                        : solution.roots.length === 0
                                            ? '\\text{Корней нет}'
                                            : solution.roots
                                                .map((root, index) => `x_{${index + 1}}=${formatRoot(root)}`)
                                                .join(', ');

                                    return (
                                        <S.HistoryRow key={id}>
                                            <S.EquationRow>
                                                <AIMarkdown
                                                    content={`$$${a}x^2${b >= 0 ? '+' : ''}${b}x${c >= 0 ? '+' : ''}${c}=0$$`}
                                                    fontSize="inherit"
                                                />
                                            </S.EquationRow>
                                            <S.AnswerRow>
                                                <AIMarkdown content={`$$${answer}$$`} fontSize="inherit" />
                                            </S.AnswerRow>
                                        </S.HistoryRow>
                                    );
                                })
                            )}
                        </div>
                    </S.HistoryContent>
                </S.Block>
            </S.WorkSpace>
        </S.Window>
    )
};

export default GeneratorPage