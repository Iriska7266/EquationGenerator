import homeIcon from './assets/svg/home-icon.svg'
import diceIcon from './assets/svg/dice-icon.svg'
import starsIcon from './assets/svg/stars-icon.svg'
import eyeIcon from './assets/svg/eye.svg'
import eyeSlashedIcon from './assets/svg/eye-slash.svg'

import { calculateEquationSolution } from './services/utils'

import { useState } from 'react'
import * as S from './styles/components'
import { getRandomWithPrecision } from "use-rng";

import '@ai-react-markdown/core/typography/default.css';
import 'katex/dist/katex.min.css';
import AIMarkdown from '@ai-react-markdown/core';


const formatRoot = (root) => Number(root.toFixed(4)).toString();
const formatCoefficient = (value) => value < 0 ? `(${value})` : `${value}`;


function GeneratorPage () {

    const [aTerm, setATerm] = useState()
    const [bTerm, setBTerm] = useState()
    const [cTerm, setCTerm] = useState()

    const [solution, setSolution] = useState(null);

    const termLimit = 30;

    const generateTerms = async () => {
        const seedPair = {
            clientSeed: crypto.randomUUID(),
            serverSeed: crypto.randomUUID(),
        };
        const terms = await Promise.all(
            [0, 1, 2].map((nonce) =>
                getRandomWithPrecision(
                    { ...seedPair, nonce },
                    -termLimit,
                    termLimit,
                    0
                )
            )
        );

        setATerm(terms[0]);
        setBTerm(terms[1]);
        setCTerm(terms[2]);
        setSolution(calculateEquationSolution(terms[0], terms[1], terms[2]));
    };

    const [generateButtonRippling, setGenerateButtonRippling] = useState(false);

    const handleGenerateButtonClick = async (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
        setGenerateButtonRippling(true);
        setTimeout(() => setGenerateButtonRippling(false), 600);
        await generateTerms();
    };

    const [solveVisibility, setVisible] = useState(false);
    const [solveVisibilityButtonRippling, setSolveVisibilityButtonRippling] = useState(false);

    const handleSolveVisibilityToggle = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
        setSolveVisibilityButtonRippling(true);
        setTimeout(() => setSolveVisibilityButtonRippling(false), 600);

        setVisible((v) => !v);
    };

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
                            <S.ToggleSolveButton
                                className={solveVisibilityButtonRippling ? 'ripple' : ''}
                                onClick={solution === null ? undefined : handleSolveVisibilityToggle}
                            >
                                <S.ToggleSolveIcon src={solveVisibility ?  eyeSlashedIcon : eyeIcon}></S.ToggleSolveIcon>
                                <S.ToggleSolveLabel>{solveVisibility ? "Скрыть": "Показать"}</S.ToggleSolveLabel>
                            </S.ToggleSolveButton>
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
                    <S.SubTitle>История</S.SubTitle>
                    <S.HistoryRow>
                        <S.EquationRow><AIMarkdown content={'$$12x^2+34x+56=0$$'} fontSize="inherit" /></S.EquationRow><S.AnswerRow><AIMarkdown content={`$$x_1=123, x_2=456$$`} fontSize="inherit" /></S.AnswerRow>
                    </S.HistoryRow>
                    <S.HistoryRow>
                        <S.EquationRow><AIMarkdown content={'$$12x^2-34x+56=0$$'} fontSize="inherit" /></S.EquationRow><S.AnswerRow><AIMarkdown content={'$$x_1=123, x_2=456$$'} fontSize="inherit" /></S.AnswerRow>
                    </S.HistoryRow>
                    <S.HistoryRow>
                        <S.EquationRow><AIMarkdown content={'$$-12x^2+34x-56=0$$'} fontSize="inherit" /></S.EquationRow><S.AnswerRow><AIMarkdown content={'$$x_1=123, x_2=456$$'} fontSize="inherit" /></S.AnswerRow>
                    </S.HistoryRow>
                </S.Block>
            </S.WorkSpace>
        </S.Window>
    )
};

export default GeneratorPage