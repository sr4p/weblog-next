'use client'
import React, { useState, useEffect } from 'react'
import { useField, useFormSubmitted, useWatchForm } from '@payloadcms/ui'
import { SelectInput } from '@payloadcms/ui'
import type { SelectFieldClientProps, OptionObject, ServerComponentProps } from 'payload'
import { Category } from '@/payload-types'

export const CategoriesSelectClient: React.FC<
  SelectFieldClientProps & {
    categories: Category[]
    siblingData: ServerComponentProps['siblingData']
  }
> = ({ categories, validate, field, path, siblingData, ...props }) => {
  const [options, setOptions] = useState<OptionObject[]>([])
  const { value, setValue } = useField<string[]>({ path })
  const { getDataByPath } = useWatchForm()

  console.log('path->', path)
  useEffect(() => {
    if (!value) setValue(siblingData['categories'] || [])
  }, [value])

  useEffect(() => {
    const categoriesOptions = categories
      .map((item) => ({
        label: item.title,
        value: item.id,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
    setOptions(categoriesOptions)
  }, [])

  return (
    <div>
      <label className="field-label">Categories</label>
      <SelectInput
        {...props}
        path={path}
        name={path}
        options={options}
        value={value}
        hasMany={true}
        required={true}
        placeholder="select categories..."
        onInputChange={(inputValue) => {}}
        onChange={(selectedOption) => {
          const isUpdateOptions = selectedOption.length != value.length
          if (isUpdateOptions) {
            const selectedOptionValues = (selectedOption as OptionObject[]).map(
              (item: OptionObject) => item.value,
            )

            setValue(selectedOptionValues)
          }
        }}
      />
    </div>
  )
}
