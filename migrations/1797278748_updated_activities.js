/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1262591861")

  // add field
  collection.fields.addAt(10, new SelectField({
    "help": "",
    "hidden": false,
    "id": "select3214058263",
    "maxSelect": 1,
    "name": "fuelType",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "Etanol",
      "Gasolina"
    ]
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1262591861")

  // remove field
  collection.fields.removeById("select3214058263")

  return app.save(collection)
})
