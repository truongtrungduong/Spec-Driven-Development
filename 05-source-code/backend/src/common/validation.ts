// Implements: ADR-003 – DTO validation errors (400) mapped to the error model, using MSG-013 / MSG-020 / MSG-014 texts
import { BadRequestException, ValidationError, ValidationPipe } from '@nestjs/common';
import { msg } from './messages';

function detail(e: ValidationError, parent = ''): { field: string; code: string; message: string }[] {
  const field = parent ? `${parent}.${e.property}` : e.property;
  const own = Object.entries(e.constraints ?? {}).map(([k, text]) => {
    let m = text;
    if ((k === 'isNotEmpty' || k === 'isDefined') && /should not be (empty|null or undefined)/.test(text)) m = msg('MSG-013');
    else if (k === 'maxLength' && /must be shorter/.test(text)) m = msg('MSG-020', { n: String((text.match(/(\d+)/) || [])[1] ?? '') });
    else if (k === 'isEmail' && /must be an email/.test(text)) m = msg('MSG-014');
    return { field, code: 'VALIDATION', message: m };
  });
  return own.concat(...(e.children ?? []).map((c) => detail(c, field)));
}

export const validationPipe = new ValidationPipe({
  whitelist: true,
  transform: true,
  transformOptions: { enableImplicitConversion: true },
  exceptionFactory: (errors) => {
    const details = errors.flatMap((e) => detail(e));
    return new BadRequestException({ code: 'VALIDATION', message: details[0]?.message ?? 'The request is not valid.', details });
  },
});
