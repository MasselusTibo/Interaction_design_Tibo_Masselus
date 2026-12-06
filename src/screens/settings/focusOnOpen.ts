/**
 * Zet het native autofocus-attribuut, zodat <dialog> bij het openen dit veld focust in plaats van de sluitknop.
 * (De prop autoFocus van React focust enkel bij het renderen, als het venster nog dicht is.)
 */
export const focusOnOpen = (input: HTMLInputElement | null) => input?.setAttribute('autofocus', '')
