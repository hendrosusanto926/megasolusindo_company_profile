export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function formatWhatsAppNumber(input: string) {
  const digits = input.replace(/\D/g, '');

  if (!digits) {
    return input;
  }

  return digits.match(/.{1,4}/g)?.join(' ') ?? digits;
}
