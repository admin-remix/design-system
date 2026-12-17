type ClassInput = string | number | boolean | null | undefined | ClassInput[] | Record<string, boolean | null | undefined>;
declare function cn(...inputs: ClassInput[]): string;

export { cn };
export type { ClassInput };
