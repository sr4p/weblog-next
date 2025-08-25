'use client'
import React, { useState, useEffect } from 'react'
import { useField, useFormSubmitted, useWatchForm } from '@payloadcms/ui'
import { SelectInput } from '@payloadcms/ui'
import type { SelectFieldClientProps, OptionObject, ServerComponentProps } from 'payload'
import { Category } from '@/payload-types'
import { SelectInputProps } from '@payloadcms/ui/fields/Select'

export const CategoriesSelectClient: React.FC<
  SelectFieldClientProps & {
    categories: Category[]
    siblingData: ServerComponentProps['siblingData']
  }
> = ({ categories, validate, field, path, siblingData, ...props }) => {
  const [options, setOptions] = useState<OptionObject[]>([])
  const { value, setValue } = useField<string[]>({ path })
  const { getDataByPath } = useWatchForm()

  useEffect(() => {
    // if (!value) setValue(siblingData['categoriesContent'])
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

  const handleChange = (selectedOption: OptionObject[]) => {
    const isUpdateOptions = selectedOption.length != value?.length
    if (isUpdateOptions) {
      const selectedOptionValues = selectedOption.map((item: OptionObject) => item.value)

      setValue(selectedOptionValues)
    }
  }

  return (
    <div>
      <label className="field-label">Categories</label>
      <SelectInput
        {...props}
        path={path}
        name={path}
        options={options}
        value={value}
        hasMany
        required
        placeholder="Select categories..."
        onInputChange={(inputValue) => {}}
        onChange={handleChange as SelectInputProps['onChange']}
      />
    </div>
  )
}
