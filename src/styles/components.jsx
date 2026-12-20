import { styled, keyframes } from 'styled-components'

const ripple = keyframes`
  0% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(5);
    opacity: 0;
  }
`

export const Window = styled.div`
    display: flex;
    flex-direction: row;
`

export const NavBar = styled.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 91px;
    gap: 15px;
    font-size: 16px;
`

export const InactiveNavButton = styled.div`
    display: flex;
    flex-direction: column;
    width: 93px;
    height: 80px;
    align-items: center;
    justify-content: center;
    border-radius: var(--button-corner-radius);

    &:hover {
        box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
    };
`

export const ActiveNavButton = styled.div`
    display: flex;
    flex-direction: column;
    width: 93px;
    height: 80px;
    align-items: center;
    justify-content: center;
    background-color: var(--active-button-color);
    border-radius: var(--button-corner-radius);

    &:hover {
        box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
    };
`

export const InactiveIcon = styled.img`
    width: 47px;
    height: 47px;
`

export const ActiveIcon = styled.img`
    color: var(--active-element-color);
`

export const InactiveNavLabel = styled.span`
    color: var(--color-soft-white);
`

export const ActiveNavLabel = styled.span`
    color: var(--active-element-color);
`

export const WorkSpace = styled.span`
    display: flex;
    flex-direction: column;
    align-items: center;

    margin-left: 10px;
    margin-bottom: 30px;

    padding-top: 31px;
    padding-bottom: 30px;

    gap: 49px;
    background-color: var(--color-milky);
    height: fit-content;
    width: fit-content;
    border-radius: var(--block-corner-radius);
`

export const EquationArea = styled.span`
    display: flex;
    flex-direction: column;
    width: inherit;
    align-items: center;
    justify-content: center;
    gap: 35px;
`

export const GenerateEquationButton = styled.button`
    position: relative;
    padding: 10px 20px;
    font-family: PoppinsSemiBold;
    font-weight: bold;
    font-size: 28px;
    color: var(--color-soft-white);
    overflow: hidden;
    cursor: pointer;

    background-color: var(--color-main-orange);
    border-radius: var(--button-corner-radius);
    border-style: solid;
    border-width: 1px;

    &:hover {
        box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
    };

    &::after {
        content: '';
        position: absolute;
        left: 50%;
        top: 50%;
        width: 100%;
        aspect-ratio: 1;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        pointer-events: none;
    };

    &.ripple::after {
        animation: ${ripple} 0.6s ease-out;
    };
`

export const EquationField = styled.div`
    display: flex;
    align-items: center;
    width: fit-content;
    font-size: 32px;
    gap: 10px;

    & > div {
        display: inline-flex;
    }

    & > div > p {
        margin: 0;
    }
`

export const NumberCell = styled.span`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px;
    background-color: var(--color-soft-white);
    border-radius: var(--block-corner-radius);
    border-style: solid;
    border-width: 1px;
`

export const Block = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-left: 25px;
    margin-right: 25px;
    padding: 10px;
    background-color: var(--color-soft-white);
    border-radius: var(--block-corner-radius);
    height: fit-content;
    width: fit-content;
`

export const SolveHeader = styled.div`
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
`

export const SubTitle = styled.div`
    font-family: PoppinsSemiBold;
    font-weight: bold;
    text-size: 20px;
    justify-self: center;
`

export const ToggleSolveButton = styled.button`
    position: relative;
    display: flex;
    align-items: center;
    justify-self: end;
    overflow: hidden;
    cursor: pointer;
    background-color: inherit;
    border-style: None;
    border-radius: 10px;
    gap: 7px;

    &:hover {
        box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
    };

    &::after {
        content: '';
        position: absolute;
        left: 50%;
        top: 50%;
        width: 100%;
        aspect-ratio: 1;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: translate(-50%, -50%) scale(0);
        pointer-events: none;
    };

    &.ripple::after {
        animation: ${ripple} 0.6s ease-out;
    };
`

export const ToggleSolveIcon = styled.img`
    width: 20px;
`

export const ToggleSolveLabel = styled.div`
    font-family: PoppinsRegular;
    font-weight: normal;
    font-size: 16px;
`

export const SolveArea = styled.span`
    display: flex;
    height: fit-content;
    flex-direction: column;
    gap: 15px;
`

export const SolveBlocks = styled.div`
    display: flex;
`

export const SolveBlock = styled.span`
    display: flex;
    flex-direction: column;
    align-items: center;
    border-style: solid;
    border-width: 1px;
    border-radius: var(--block-corner-radius);
    width: fit-content;
    padding: 10px 30px;
`

export const SolveLabel = styled.span`
    font-size: 24px;

    display: flex;
    justify-content: center;
    background-color: var(--color-main-orange);
    border-radius: var(--button-corner-radius);

    color: var(--color-soft-white);

    width: fit-content;
    padding: 10px 15px;
`

export const Solve = styled.div`
    display: flex;
    flex-direction: column;
    margin-top: 15px;
    font-family: PoppinsRegular;
    font-weight: normal;
    gap: 15px;

    overflow: hidden;
    max-height: ${({ $visible }) => ($visible ? '500px' : '0')};
    opacity: ${({ $visible }) => ($visible ? 1 : 0)};
    transition: max-height 0.3s ease, opacity 0.3s ease;

    & > div {
        text-align: center;
    }
`

export const HistoryRow = styled.div`
    display: flex;
    width: fit-content;
    gap: 15px;
`

export const EquationRow = styled.span`
    font-family: PoppinsRegular;
    font-weight: normal;
    background-color: var(--color-milky);
    padding: 20px;
    border-radius: var(--block-corner-radius);
    margin-top: 15px;
`

export const AnswerRow = styled.span`
    font-family: PoppinsSemiBold;
    font-weight: bold;
    background-color: var(--color-milky);
    padding: 20px;
    border-radius: var(--block-corner-radius);
    margin-top: 15px;
`
