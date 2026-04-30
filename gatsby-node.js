const path = require("path");

exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions
  createTypes(`
    type CategoriesJson implements Node {
      slug: String!
      title: String!
      descr: String
      longDescription: String
      whatIncludes: String
      price: String
      filepath: String
      mediaType: String
      works: [String]
      workExtensions: [String]
    }
  `)
}

exports.createPages = async ({ graphql, actions }) => {
  const { data } = await graphql(`
    query {
      allCategoriesJson {
        nodes {
          slug
          title
          descr
          longDescription
          whatIncludes
          price
          works
          filepath
          mediaType
          workExtensions
        }
      }
    }`)
  const { createPage } = actions
  const catTemplate = path.resolve(`src/templates/category.js`)
  data.allCategoriesJson.nodes.forEach(category => {
    createPage({
      path: category.slug,
      component: catTemplate,
      context: {
        slug: category.slug,
        filepath: category.filepath,
        title: category.title,
        descr: category.descr,
        longDescription: category.longDescription,
        whatIncludes: category.whatIncludes,
        price: category.price,
        works: category.works,
        mediaType: category.mediaType,
        workExtensions: category.workExtensions,
      },
    })
  })
}
