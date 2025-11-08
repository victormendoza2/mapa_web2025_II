var wms_layers = [];

var format_Departamento_0 = new ol.format.GeoJSON();
var features_Departamento_0 = format_Departamento_0.readFeatures(json_Departamento_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_0.addFeatures(features_Departamento_0);
var lyr_Departamento_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_0, 
                style: style_Departamento_0,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_0.png" /> Departamento'
            });

lyr_Departamento_0.setVisible(true);
var layersList = [lyr_Departamento_0];
lyr_Departamento_0.set('fieldAliases', {'NOMBDEP': 'Nombre del departamento', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'videos': 'Video Informativo', 'wiki': 'Información del departamento', 'imagen': 'Ubicación del departamento', });
lyr_Departamento_0.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'Hidden', 'FIRST_IDDP': 'Hidden', 'HECTARES': 'Hidden', 'videos': 'TextEdit', 'wiki': 'TextEdit', 'imagen': 'ExternalResource', });
lyr_Departamento_0.set('fieldLabels', {'NOMBDEP': 'header label - always visible', 'COUNT': 'header label - always visible', 'FIRST_IDDP': 'header label - always visible', 'HECTARES': 'header label - always visible', 'videos': 'header label - always visible', 'wiki': 'header label - always visible', 'imagen': 'header label - always visible', });
lyr_Departamento_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});