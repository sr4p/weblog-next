import React from 'react'
import { SelectFieldServerComponent } from 'payload'
import { CategoriesSelectClient } from './CategoriesSelect.client'

export const CategoriesSelectServer: SelectFieldServerComponent = async ({
  path,
  payload,
  clientField,
  siblingData,
  collectionSlug,
}) => {
  const categoriesList = await payload.find({
    collection: 'categories',
    where: {
      channel: { exists: true },
      'channel.slug': { equals: collectionSlug },
    },
    populate: {
      channels: {
        slug: true,
      },
    },
    sort: 'title',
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
