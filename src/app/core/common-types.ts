export type CoercedBoolean = boolean | '' | undefined | unknown;

export type Indexable<T> = { [key: string]: T };
