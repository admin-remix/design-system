import type { ComponentPropsWithoutRef, ElementRef } from 'react'
import { forwardRef } from 'react'

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export const Table = forwardRef<
  ElementRef<'table'>,
  ComponentPropsWithoutRef<'table'>
>(function Table({ className, ...props }, ref) {
  return (
    <div data-slot="table-wrap" className="ar-table-wrap">
      <table ref={ref} data-slot="table" className={cx('ar-table', className)} {...props} />
    </div>
  )
})

export const TableHeader = forwardRef<
  ElementRef<'thead'>,
  ComponentPropsWithoutRef<'thead'>
>(function TableHeader({ className, ...props }, ref) {
  return (
    <thead
      ref={ref}
      data-slot="table-header"
      className={cx('ar-table__header', className)}
      {...props}
    />
  )
})

export const TableBody = forwardRef<
  ElementRef<'tbody'>,
  ComponentPropsWithoutRef<'tbody'>
>(function TableBody({ className, ...props }, ref) {
  return (
    <tbody
      ref={ref}
      data-slot="table-body"
      className={cx('ar-table__body', className)}
      {...props}
    />
  )
})

export const TableFooter = forwardRef<
  ElementRef<'tfoot'>,
  ComponentPropsWithoutRef<'tfoot'>
>(function TableFooter({ className, ...props }, ref) {
  return (
    <tfoot
      ref={ref}
      data-slot="table-footer"
      className={cx('ar-table__footer', className)}
      {...props}
    />
  )
})

export const TableRow = forwardRef<
  ElementRef<'tr'>,
  ComponentPropsWithoutRef<'tr'>
>(function TableRow({ className, ...props }, ref) {
  return (
    <tr ref={ref} data-slot="table-row" className={cx('ar-table__row', className)} {...props} />
  )
})

export const TableHead = forwardRef<
  ElementRef<'th'>,
  ComponentPropsWithoutRef<'th'>
>(function TableHead({ className, ...props }, ref) {
  return (
    <th ref={ref} data-slot="table-head" className={cx('ar-table__head', className)} {...props} />
  )
})

export const TableCell = forwardRef<
  ElementRef<'td'>,
  ComponentPropsWithoutRef<'td'>
>(function TableCell({ className, ...props }, ref) {
  return (
    <td ref={ref} data-slot="table-cell" className={cx('ar-table__cell', className)} {...props} />
  )
})

export const TableCaption = forwardRef<
  ElementRef<'caption'>,
  ComponentPropsWithoutRef<'caption'>
>(function TableCaption({ className, ...props }, ref) {
  return (
    <caption
      ref={ref}
      data-slot="table-caption"
      className={cx('ar-table__caption', className)}
      {...props}
    />
  )
})
