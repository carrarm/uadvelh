import { CoercedBoolean, Indexable } from './common-types';

export type CoercedProperties = Indexable<boolean>;

export const coerceBoolean = (value: CoercedBoolean): boolean => value === '' || !!value;

export const coerceAll = (obj: object, fields: string[]): CoercedProperties => {
  const coerced: CoercedProperties = {};
  fields.forEach((field) => {
    coerced[field] = coerceBoolean(Reflect.get(obj, field));
  });
  return coerced;
};
