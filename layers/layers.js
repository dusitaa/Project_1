var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Untitledmap_1 = new ol.format.GeoJSON();
var features_Untitledmap_1 = format_Untitledmap_1.readFeatures(json_Untitledmap_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Untitledmap_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Untitledmap_1.addFeatures(features_Untitledmap_1);
var lyr_Untitledmap_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Untitledmap_1, 
                style: style_Untitledmap_1,
                popuplayertitle: 'Untitled map- ร้านขายอาหารสัตว์ในเมืองขอนแก่น',
                interactive: true,
                title: '<img src="styles/legend/Untitledmap_1.png" /> Untitled map- ร้านขายอาหารสัตว์ในเมืองขอนแก่น'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Untitledmap_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Untitledmap_1];
lyr_Untitledmap_1.set('fieldAliases', {'name': 'name', 'description': 'description', });
lyr_Untitledmap_1.set('fieldImages', {'name': 'TextEdit', 'description': 'TextEdit', });
lyr_Untitledmap_1.set('fieldLabels', {'name': 'no label', 'description': 'no label', });
lyr_Untitledmap_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});