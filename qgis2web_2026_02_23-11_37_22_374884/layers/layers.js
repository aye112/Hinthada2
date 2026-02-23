var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Hinthadawards_2 = new ol.format.GeoJSON();
var features_Hinthadawards_2 = format_Hinthadawards_2.readFeatures(json_Hinthadawards_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hinthadawards_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hinthadawards_2.addFeatures(features_Hinthadawards_2);
var lyr_Hinthadawards_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hinthadawards_2, 
                style: style_Hinthadawards_2,
                popuplayertitle: 'Hinthada wards',
                interactive: true,
                title: '<img src="styles/legend/Hinthadawards_2.png" /> Hinthada wards'
            });
var format_HinthadaTown_3 = new ol.format.GeoJSON();
var features_HinthadaTown_3 = format_HinthadaTown_3.readFeatures(json_HinthadaTown_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HinthadaTown_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HinthadaTown_3.addFeatures(features_HinthadaTown_3);
var lyr_HinthadaTown_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HinthadaTown_3, 
                style: style_HinthadaTown_3,
                popuplayertitle: 'Hinthada Town',
                interactive: true,
                title: '<img src="styles/legend/HinthadaTown_3.png" /> Hinthada Town'
            });
var format_HinthadaTown_4 = new ol.format.GeoJSON();
var features_HinthadaTown_4 = format_HinthadaTown_4.readFeatures(json_HinthadaTown_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HinthadaTown_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HinthadaTown_4.addFeatures(features_HinthadaTown_4);
var lyr_HinthadaTown_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HinthadaTown_4, 
                style: style_HinthadaTown_4,
                popuplayertitle: 'Hinthada Town',
                interactive: true,
                title: '<img src="styles/legend/HinthadaTown_4.png" /> Hinthada Town'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_Hinthadawards_2.setVisible(true);lyr_HinthadaTown_3.setVisible(true);lyr_HinthadaTown_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_OSMStandard_1,lyr_Hinthadawards_2,lyr_HinthadaTown_3,lyr_HinthadaTown_4];
lyr_Hinthadawards_2.set('fieldAliases', {'ST': 'ST', 'ST_PCODE': 'ST_PCODE', 'DT': 'DT', 'DT_PCODE': 'DT_PCODE', 'TS': 'TS', 'TS_PCODE': 'TS_PCODE', 'TOWN': 'TOWN', 'TOWN_PCODE': 'TOWN_PCODE', 'WARD': 'WARD', 'WARD_PCODE': 'WARD_PCODE', 'WARD_MMR': 'WARD_MMR', 'SOURCE': 'SOURCE', 'REMARK': 'REMARK', 'PCode_V': 'PCode_V', });
lyr_HinthadaTown_3.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'uid': 'uid', 'user': 'user', 'timestamp': 'timestamp', 'waterway': 'waterway', 'name': 'name', });
lyr_HinthadaTown_4.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'uid': 'uid', 'user': 'user', 'timestamp': 'timestamp', 'tunnel': 'tunnel', 'surface': 'surface', 'smoothness': 'smoothness', 'highway': 'highway', 'name': 'name', 'oneway': 'oneway', 'bridge': 'bridge', 'width': 'width', 'layer': 'layer', });
lyr_Hinthadawards_2.set('fieldImages', {'ST': 'TextEdit', 'ST_PCODE': 'TextEdit', 'DT': 'TextEdit', 'DT_PCODE': 'TextEdit', 'TS': 'TextEdit', 'TS_PCODE': 'TextEdit', 'TOWN': 'TextEdit', 'TOWN_PCODE': 'TextEdit', 'WARD': 'TextEdit', 'WARD_PCODE': 'TextEdit', 'WARD_MMR': 'TextEdit', 'SOURCE': 'TextEdit', 'REMARK': 'TextEdit', 'PCode_V': 'TextEdit', });
lyr_HinthadaTown_3.set('fieldImages', {'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'uid': 'Range', 'user': 'TextEdit', 'timestamp': 'DateTime', 'waterway': 'TextEdit', 'name': 'TextEdit', });
lyr_HinthadaTown_4.set('fieldImages', {'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'uid': 'Range', 'user': 'TextEdit', 'timestamp': 'DateTime', 'tunnel': 'TextEdit', 'surface': 'TextEdit', 'smoothness': 'TextEdit', 'highway': 'TextEdit', 'name': 'TextEdit', 'oneway': 'TextEdit', 'bridge': 'TextEdit', 'width': 'TextEdit', 'layer': 'TextEdit', });
lyr_Hinthadawards_2.set('fieldLabels', {'ST': 'no label', 'ST_PCODE': 'no label', 'DT': 'no label', 'DT_PCODE': 'no label', 'TS': 'no label', 'TS_PCODE': 'no label', 'TOWN': 'no label', 'TOWN_PCODE': 'no label', 'WARD': 'no label', 'WARD_PCODE': 'no label', 'WARD_MMR': 'no label', 'SOURCE': 'no label', 'REMARK': 'no label', 'PCode_V': 'no label', });
lyr_HinthadaTown_3.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'inline label - visible with data', 'uid': 'no label', 'user': 'no label', 'timestamp': 'no label', 'waterway': 'no label', 'name': 'no label', });
lyr_HinthadaTown_4.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'uid': 'no label', 'user': 'no label', 'timestamp': 'no label', 'tunnel': 'no label', 'surface': 'no label', 'smoothness': 'no label', 'highway': 'no label', 'name': 'no label', 'oneway': 'no label', 'bridge': 'no label', 'width': 'no label', 'layer': 'no label', });
lyr_HinthadaTown_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});