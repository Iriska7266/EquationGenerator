import { createGlobalStyle } from "styled-components";


export const GlobalStyle = createGlobalStyle`
    :root {
        --color-main-orange: #FA8112;
        --color-soft-white: #FAF3E1;
        --color-milky: #F5E7C6;
        --color-black: #222222;
        --active-button-color: #FA9D12;
        --active-element-color: #FEE39D;

        --block-corner-radius: 18px;
        --button-corner-radius: 18px;
    };
    body {
        display: flex;
        justify-content: center;
        background-color: var(--color-main-orange);
        padding-top: 51px;
        font-family: PoppinsSemiBold, sans-serif;
        font-size: 24px;
        font-weight: bold;
    }
`;