import React from 'react'
import { getPayload, SelectFieldServerComponent } from 'payload'
import { CategoriesSelectClient } from './CategoriesSelect.client'

export const CategoriesSelectServer: SelectFieldServerComponent = async ({
  path,
  payload,
  clientField,
  siblingData,
}) => {
  const categoriesList = await payload.find({
    collection: 'categories',
    where: {},
    sort: 'sortOrder',
    limit: 200,
  })

  return (
    <CategoriesSelectClient
      siblingData={siblingData}
      field={clientField}
      categories={categoriesList.docs}
      path={path}
    />
  )
}
