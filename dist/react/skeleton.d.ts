import * as react from 'react';
import { HTMLAttributes } from 'react';

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    circle?: boolean;
}
declare function Skeleton({ circle, className, ...props }: SkeletonProps): react.JSX.Element;
interface SkeletonTextProps extends HTMLAttributes<HTMLDivElement> {
    lines?: number;
}
declare function SkeletonText({ lines, className, ...props }: SkeletonTextProps): react.JSX.Element;
interface SkeletonTableProps extends HTMLAttributes<HTMLDivElement> {
    rows?: number;
    columns?: number;
}
declare function SkeletonTable({ rows, columns, className, ...props }: SkeletonTableProps): react.JSX.Element;

export { Skeleton, SkeletonTable, SkeletonText };
export type { SkeletonProps, SkeletonTableProps, SkeletonTextProps };
