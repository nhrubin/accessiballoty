import pdfplumber
from string import Template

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

print(geojson_prefix)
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
      print(geojson_template.substitute(county=county, name=name, locType=locType, address=address, desc=desc, lat=lat, lng=lng))
print(geojson_suffix)

