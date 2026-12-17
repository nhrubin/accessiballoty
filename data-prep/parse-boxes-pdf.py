import pdfplumber
from string import Template
import json

boxes = {
  "type": "FeatureCollection",
  "features": []
}

geojson_prefix = '''{
   "type": "FeatureCollection",
   "features": ['''
geojson_template = Template('''{
	   "type": "Feature",
	   "geometry": {
		   "type": "Point",
		   "coordinates": [$lng, $lat]
	   },
	   "properties": {
		   "county": "$county",
           "name": "$name",
           "locType": "$locType",
           "address": "$address",
           "description": "$desc"
	   }
   },''')
geojson_suffix = ']}'

with pdfplumber.open("data-prep/boxes.pdf") as pdf:
  for page in pdf.pages:
    table = page.extract_table()
    for row in table:
      if (row[0] == "County"):
        continue # skip header rows
      county = row[0]
      name = row[1].replace("\n", " ")
      locType = row[2].upper()
      address = row[3].replace("\n", " ")
      desc = row[4].replace("\n", " ")
      lat = row[5]
      lng = row[6]
      box = {
        "type": "Feature",
        "geometry": {
          "type": "Point",
          "coordinates": [lng, lat],
        },
        "properties": {
           "county": county,
           "name": name,
           "locType": locType,
           "address": address,
           "description": desc
        }
      }
      boxes["features"].append(box)

with open("data/drop-boxes.json", mode="w", encoding="utf-8") as file:
  json.dump(boxes, file, indent=4)

