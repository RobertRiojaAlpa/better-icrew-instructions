//v2
class TextUtils {
    static skipUntil(rawText, skipUntilText) {
        return rawText.slice(rawText.indexOf(skipUntilText));
    }

    static skipIncluding(rawText, skipIncludingText) {
        return rawText.slice(rawText.indexOf(skipIncludingText) + skipIncludingText.length);
    }

    static outputUntil(rawText, outputUntilText) {
        return rawText.slice(0, rawText.indexOf(outputUntilText));
    }

    static outputIncluding(rawText, outputIncludingText) {
        return rawText.slice(0, rawText.indexOf(outputIncludingText) + outputIncludingText.length);
    }

    static replaceAt(rawText, newText, charIndex, lineIndex = 0) {
        const lines = rawText.split(/\r?\n/);
        
        while(lines.length <= lineIndex) {
            lines.push("");
        }

        lines[lineIndex] = lines[lineIndex].padEnd(charIndex, " ");
        lines[lineIndex] = lines[lineIndex].substring(0, charIndex) + newText + lines[lineIndex].substring(charIndex + newText.length);

        return lines.join("\n");
    }

    static replaceLine(rawText, newText, lineIndex = 0) {
        const lines = rawText.split(/\r?\n/);
        
        while(lines.length <= lineIndex) {
            lines.push("");
        }

        lines[lineIndex] = newText;

        return lines.join("\n");
    }
}
