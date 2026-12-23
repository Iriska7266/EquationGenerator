import AIMarkdown from '@ai-react-markdown/core';
import { NumberCell } from '../styles/components';

export function Equation ({ aTerm, bTerm, cTerm }) {
    return (
        <>
            <NumberCell>{aTerm}</NumberCell>
            <AIMarkdown content='$*X^2$' fontSize="inherit" />
            <NumberCell>{bTerm >= 0 ? "+" : ""}{bTerm}</NumberCell>
            <AIMarkdown content='$*X$' fontSize="inherit" />
            <NumberCell >{cTerm >= 0 ? "+" : ""}{cTerm}</NumberCell>
            <AIMarkdown content='= 0' fontSize="inherit" />
        </>
    )
}