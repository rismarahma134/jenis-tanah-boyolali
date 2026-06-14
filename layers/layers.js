var wms_layers = [];


        var lyr_acara5_0 = new ol.layer.Tile({
            'title': 'acara 5',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_JenisTanahBoyolali_1 = new ol.format.GeoJSON();
var features_JenisTanahBoyolali_1 = format_JenisTanahBoyolali_1.readFeatures(json_JenisTanahBoyolali_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JenisTanahBoyolali_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JenisTanahBoyolali_1.addFeatures(features_JenisTanahBoyolali_1);
var lyr_JenisTanahBoyolali_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JenisTanahBoyolali_1, 
                style: style_JenisTanahBoyolali_1,
                popuplayertitle: ' Jenis Tanah Boyolali',
                interactive: true,
    title: ' Jenis Tanah Boyolali<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_0.png" /> Andosol Coklat<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_1.png" /> Andosol Coklat dan Latosol Coklat Kemerahan<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_2.png" /> Asosiasi Litosol dan Grumusol Kelabu Tua<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_3.png" /> Asosiasi Mediteran Coklat Litosol<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_4.png" /> Grumusol Kelabu<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_5.png" /> Grumusol Kelabu Tua<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_6.png" /> Kompleks Andosol Kelabu Tua dan Litosol<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_7.png" /> Kompleks Grumusol Kelabu dan Litosol<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_8.png" /> Kompleks Regosol Kelabu dan Grumusol Kelabu Tua<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_9.png" /> Kompleks Regosol Kelabu dan Litosol<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_10.png" /> Mediteran Merah Tua dan Regosol<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_11.png" /> Regosol Coklat Kekelabuan<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_12.png" /> Regosol Kelabu<br />\
    <img src="styles/legend/JenisTanahBoyolali_1_13.png" /> <br />' });

lyr_acara5_0.setVisible(true);lyr_JenisTanahBoyolali_1.setVisible(true);
var layersList = [lyr_acara5_0,lyr_JenisTanahBoyolali_1];
lyr_JenisTanahBoyolali_1.set('fieldAliases', {'fid': 'fid', 'MACAM_TANA': 'MACAM_TANA', 'BAHAN_INDU': 'BAHAN_INDU', 'FISIOGRAFI': 'FISIOGRAFI', 'SKOR_JT': 'SKOR_JT', });
lyr_JenisTanahBoyolali_1.set('fieldImages', {'fid': 'TextEdit', 'MACAM_TANA': 'TextEdit', 'BAHAN_INDU': 'TextEdit', 'FISIOGRAFI': 'TextEdit', 'SKOR_JT': 'Range', });
lyr_JenisTanahBoyolali_1.set('fieldLabels', {'fid': 'no label', 'MACAM_TANA': 'no label', 'BAHAN_INDU': 'no label', 'FISIOGRAFI': 'no label', 'SKOR_JT': 'no label', });
lyr_JenisTanahBoyolali_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});