import homeIcon from './assets/svg/home-icon.svg'
import diceIcon from './assets/svg/dice-icon.svg'
import starsIcon from './assets/svg/stars-icon.svg'
import eyeIcon from './assets/svg/eye.svg'
import eyeSlashedIcon from './assets/svg/eye-slash.svg'

import { useEquation } from './services/use_equation'
import * as S from './styles/components'

import '@ai-react-markdown/core/typography/default.css';
import 'katex/dist/katex.min.css';
import { Equation } from './components/equation'
import { SolutionContent } from './components/solution'
import { EquationHistoryContent } from './components/history'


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
                        <Equation 
                            aTerm={aTerm}
                            bTerm={bTerm}
                            cTerm={cTerm}
                        />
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

                                <SolutionContent 
                                    aTerm={aTerm}
                                    bTerm={bTerm}
                                    cTerm={cTerm}
                                    solution={solution}
                                    solveVisibility={solveVisibility}
                                />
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
                        <EquationHistoryContent history={history}/>
                    </S.HistoryContent>
                </S.Block>
            </S.WorkSpace>
        </S.Window>
    )
};

export default GeneratorPage