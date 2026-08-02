var wms_layers = [];


        var lyr_WorldImagery_0 = new ol.layer.Tile({
            'title': 'World Imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleTerrainHybrid_1 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleStelite_2 = new ol.layer.Tile({
            'title': 'Google Stelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSteliteHybrid_3 = new ol.layer.Tile({
            'title': 'Google Stelite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_4 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PenggunaanLahan_5 = new ol.format.GeoJSON();
var features_PenggunaanLahan_5 = format_PenggunaanLahan_5.readFeatures(json_PenggunaanLahan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahan_5.addFeatures(features_PenggunaanLahan_5);
var lyr_PenggunaanLahan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahan_5, 
                style: style_PenggunaanLahan_5,
                popuplayertitle: 'Penggunaan Lahan',
                interactive: true,
    title: 'Penggunaan Lahan<br />\
    <img src="styles/legend/PenggunaanLahan_5_0.png" /> Ladang<br />\
    <img src="styles/legend/PenggunaanLahan_5_1.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahan_5_2.png" /> Ruang Terbuka Hijau<br />' });
var format_JalanKecil_6 = new ol.format.GeoJSON();
var features_JalanKecil_6 = format_JalanKecil_6.readFeatures(json_JalanKecil_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKecil_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKecil_6.addFeatures(features_JalanKecil_6);
var lyr_JalanKecil_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKecil_6, 
                style: style_JalanKecil_6,
                popuplayertitle: 'Jalan Kecil',
                interactive: false,
                title: '<img src="styles/legend/JalanKecil_6.png" /> Jalan Kecil'
            });
var format_JalanLokal_7 = new ol.format.GeoJSON();
var features_JalanLokal_7 = format_JalanLokal_7.readFeatures(json_JalanLokal_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanLokal_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanLokal_7.addFeatures(features_JalanLokal_7);
var lyr_JalanLokal_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanLokal_7, 
                style: style_JalanLokal_7,
                popuplayertitle: 'Jalan Lokal',
                interactive: false,
                title: '<img src="styles/legend/JalanLokal_7.png" /> Jalan Lokal'
            });
var format_JalanRayaPrimer_8 = new ol.format.GeoJSON();
var features_JalanRayaPrimer_8 = format_JalanRayaPrimer_8.readFeatures(json_JalanRayaPrimer_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRayaPrimer_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRayaPrimer_8.addFeatures(features_JalanRayaPrimer_8);
var lyr_JalanRayaPrimer_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRayaPrimer_8, 
                style: style_JalanRayaPrimer_8,
                popuplayertitle: 'Jalan Raya Primer',
                interactive: false,
                title: '<img src="styles/legend/JalanRayaPrimer_8.png" /> Jalan Raya Primer'
            });
var format_Bangunan_9 = new ol.format.GeoJSON();
var features_Bangunan_9 = format_Bangunan_9.readFeatures(json_Bangunan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangunan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangunan_9.addFeatures(features_Bangunan_9);
var lyr_Bangunan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangunan_9, 
                style: style_Bangunan_9,
                popuplayertitle: 'Bangunan',
                interactive: false,
                title: '<img src="styles/legend/Bangunan_9.png" /> Bangunan'
            });
var format_AreaLuar_10 = new ol.format.GeoJSON();
var features_AreaLuar_10 = format_AreaLuar_10.readFeatures(json_AreaLuar_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaLuar_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaLuar_10.addFeatures(features_AreaLuar_10);
var lyr_AreaLuar_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaLuar_10, 
                style: style_AreaLuar_10,
                popuplayertitle: 'Area Luar',
                interactive: false,
                title: '<img src="styles/legend/AreaLuar_10.png" /> Area Luar'
            });
var format_BatasRW_11 = new ol.format.GeoJSON();
var features_BatasRW_11 = format_BatasRW_11.readFeatures(json_BatasRW_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasRW_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasRW_11.addFeatures(features_BatasRW_11);
var lyr_BatasRW_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasRW_11, 
                style: style_BatasRW_11,
                popuplayertitle: 'Batas RW',
                interactive: true,
                title: '<img src="styles/legend/BatasRW_11.png" /> Batas RW'
            });
var format_BatasDesa_12 = new ol.format.GeoJSON();
var features_BatasDesa_12 = format_BatasDesa_12.readFeatures(json_BatasDesa_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesa_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_12.addFeatures(features_BatasDesa_12);
var lyr_BatasDesa_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_12, 
                style: style_BatasDesa_12,
                popuplayertitle: 'Batas Desa',
                interactive: true,
                title: '<img src="styles/legend/BatasDesa_12.png" /> Batas Desa'
            });
var format_BatasKecamatan_13 = new ol.format.GeoJSON();
var features_BatasKecamatan_13 = format_BatasKecamatan_13.readFeatures(json_BatasKecamatan_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_13.addFeatures(features_BatasKecamatan_13);
var lyr_BatasKecamatan_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_13, 
                style: style_BatasKecamatan_13,
                popuplayertitle: 'Batas Kecamatan',
                interactive: false,
                title: '<img src="styles/legend/BatasKecamatan_13.png" /> Batas Kecamatan'
            });
var format_BatasKabupaten_14 = new ol.format.GeoJSON();
var features_BatasKabupaten_14 = format_BatasKabupaten_14.readFeatures(json_BatasKabupaten_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_14.addFeatures(features_BatasKabupaten_14);
var lyr_BatasKabupaten_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_14, 
                style: style_BatasKabupaten_14,
                popuplayertitle: 'Batas Kabupaten',
                interactive: false,
                title: '<img src="styles/legend/BatasKabupaten_14.png" /> Batas Kabupaten'
            });
var format_BatasProvinsi_15 = new ol.format.GeoJSON();
var features_BatasProvinsi_15 = format_BatasProvinsi_15.readFeatures(json_BatasProvinsi_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasProvinsi_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasProvinsi_15.addFeatures(features_BatasProvinsi_15);
var lyr_BatasProvinsi_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasProvinsi_15, 
                style: style_BatasProvinsi_15,
                popuplayertitle: 'Batas Provinsi',
                interactive: false,
                title: '<img src="styles/legend/BatasProvinsi_15.png" /> Batas Provinsi'
            });
var format_TitikPentingDesa_16 = new ol.format.GeoJSON();
var features_TitikPentingDesa_16 = format_TitikPentingDesa_16.readFeatures(json_TitikPentingDesa_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPentingDesa_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPentingDesa_16.addFeatures(features_TitikPentingDesa_16);
var lyr_TitikPentingDesa_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPentingDesa_16, 
                style: style_TitikPentingDesa_16,
                popuplayertitle: 'Titik Penting Desa',
                interactive: true,
    title: 'Titik Penting Desa<br />\
    <img src="styles/legend/TitikPentingDesa_16_0.png" /> Bank Sampah<br />\
    <img src="styles/legend/TitikPentingDesa_16_1.png" /> Daerah Rawan Genangan<br />\
    <img src="styles/legend/TitikPentingDesa_16_2.png" /> Gereja Toraja Mamasa<br />\
    <img src="styles/legend/TitikPentingDesa_16_3.png" /> Kantor Kelurahan<br />\
    <img src="styles/legend/TitikPentingDesa_16_4.png" /> Kebun Raya Jompie<br />\
    <img src="styles/legend/TitikPentingDesa_16_5.png" /> Masjid Adzikra<br />\
    <img src="styles/legend/TitikPentingDesa_16_6.png" /> Masjid Al Azhar<br />\
    <img src="styles/legend/TitikPentingDesa_16_7.png" /> Masjid Al Irsyad<br />\
    <img src="styles/legend/TitikPentingDesa_16_8.png" /> Masjid Babul Khaer<br />\
    <img src="styles/legend/TitikPentingDesa_16_9.png" /> Masjid Jami Babusyuhada<br />\
    <img src="styles/legend/TitikPentingDesa_16_10.png" /> Perkebunan Hijau<br />\
    <img src="styles/legend/TitikPentingDesa_16_11.png" /> SDN 23 Parepare<br />\
    <img src="styles/legend/TitikPentingDesa_16_12.png" /> SDN 70 Parepare<br />\
    <img src="styles/legend/TitikPentingDesa_16_13.png" /> Sumur Ahmad Yani<br />\
    <img src="styles/legend/TitikPentingDesa_16_14.png" /> Sumur Umum<br />\
    <img src="styles/legend/TitikPentingDesa_16_15.png" /> TPS Makkulau<br />\
    <img src="styles/legend/TitikPentingDesa_16_16.png" /> TPS Takkalao<br />' });

lyr_WorldImagery_0.setVisible(true);lyr_GoogleTerrainHybrid_1.setVisible(true);lyr_GoogleStelite_2.setVisible(true);lyr_GoogleSteliteHybrid_3.setVisible(true);lyr_OpenStreetMap_4.setVisible(true);lyr_PenggunaanLahan_5.setVisible(true);lyr_JalanKecil_6.setVisible(true);lyr_JalanLokal_7.setVisible(true);lyr_JalanRayaPrimer_8.setVisible(true);lyr_Bangunan_9.setVisible(true);lyr_AreaLuar_10.setVisible(true);lyr_BatasRW_11.setVisible(true);lyr_BatasDesa_12.setVisible(true);lyr_BatasKecamatan_13.setVisible(true);lyr_BatasKabupaten_14.setVisible(true);lyr_BatasProvinsi_15.setVisible(true);lyr_TitikPentingDesa_16.setVisible(true);
var layersList = [lyr_WorldImagery_0,lyr_GoogleTerrainHybrid_1,lyr_GoogleStelite_2,lyr_GoogleSteliteHybrid_3,lyr_OpenStreetMap_4,lyr_PenggunaanLahan_5,lyr_JalanKecil_6,lyr_JalanLokal_7,lyr_JalanRayaPrimer_8,lyr_Bangunan_9,lyr_AreaLuar_10,lyr_BatasRW_11,lyr_BatasDesa_12,lyr_BatasKecamatan_13,lyr_BatasKabupaten_14,lyr_BatasProvinsi_15,lyr_TitikPentingDesa_16];
lyr_PenggunaanLahan_5.set('fieldAliases', {'fid': 'fid', 'Lahan': 'Lahan', });
lyr_JalanKecil_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'school:type_idn': 'school:type_idn', 'service': 'service', 'covered': 'covered', 'bridge': 'bridge', 'motor_vehicle': 'motor_vehicle', 'tower:type': 'tower:type', 'tower:construction': 'tower:construction', 'operator': 'operator', 'man_made': 'man_made', 'communication:mobile_phone': 'communication:mobile_phone', 'barrier': 'barrier', 'voltage': 'voltage', 'power': 'power', 'frequency': 'frequency', 'cables': 'cables', 'bicycle': 'bicycle', 'motorcycle': 'motorcycle', 'motorcar': 'motorcar', 'access': 'access', 'layer': 'layer', 'width': 'width', 'smoothness': 'smoothness', 'lanes': 'lanes', 'waterway': 'waterway', 'name:etymology:wikipedia': 'name:etymology:wikipedia', 'name:etymology:wikidata': 'name:etymology:wikidata', 'name': 'name', 'alt_name': 'alt_name', 'surface': 'surface', 'oneway': 'oneway', 'highway': 'highway', 'mooring': 'mooring', 'boundary': 'boundary', 'admin_level': 'admin_level', 'natural': 'natural', });
lyr_JalanLokal_7.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'school:type_idn': 'school:type_idn', 'service': 'service', 'covered': 'covered', 'bridge': 'bridge', 'motor_vehicle': 'motor_vehicle', 'tower:type': 'tower:type', 'tower:construction': 'tower:construction', 'operator': 'operator', 'man_made': 'man_made', 'communication:mobile_phone': 'communication:mobile_phone', 'barrier': 'barrier', 'voltage': 'voltage', 'power': 'power', 'frequency': 'frequency', 'cables': 'cables', 'bicycle': 'bicycle', 'motorcycle': 'motorcycle', 'motorcar': 'motorcar', 'access': 'access', 'layer': 'layer', 'width': 'width', 'smoothness': 'smoothness', 'lanes': 'lanes', 'waterway': 'waterway', 'name:etymology:wikipedia': 'name:etymology:wikipedia', 'name:etymology:wikidata': 'name:etymology:wikidata', 'name': 'name', 'alt_name': 'alt_name', 'surface': 'surface', 'oneway': 'oneway', 'highway': 'highway', 'mooring': 'mooring', 'boundary': 'boundary', 'admin_level': 'admin_level', 'natural': 'natural', });
lyr_JalanRayaPrimer_8.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'school:type_idn': 'school:type_idn', 'service': 'service', 'covered': 'covered', 'bridge': 'bridge', 'motor_vehicle': 'motor_vehicle', 'tower:type': 'tower:type', 'tower:construction': 'tower:construction', 'operator': 'operator', 'man_made': 'man_made', 'communication:mobile_phone': 'communication:mobile_phone', 'barrier': 'barrier', 'voltage': 'voltage', 'power': 'power', 'frequency': 'frequency', 'cables': 'cables', 'bicycle': 'bicycle', 'motorcycle': 'motorcycle', 'motorcar': 'motorcar', 'access': 'access', 'layer': 'layer', 'width': 'width', 'smoothness': 'smoothness', 'lanes': 'lanes', 'waterway': 'waterway', 'name:etymology:wikipedia': 'name:etymology:wikipedia', 'name:etymology:wikidata': 'name:etymology:wikidata', 'name': 'name', 'alt_name': 'alt_name', 'surface': 'surface', 'oneway': 'oneway', 'highway': 'highway', 'mooring': 'mooring', 'boundary': 'boundary', 'admin_level': 'admin_level', 'natural': 'natural', });
lyr_Bangunan_9.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'depot': 'depot', 'information': 'information', 'branch': 'branch', 'water': 'water', 'natural': 'natural', 'intermittent': 'intermittent', 'residential': 'residential', 'social_facility': 'social_facility', 'addr:street': 'addr:street', 'addr:postcode': 'addr:postcode', 'addr:housenumber': 'addr:housenumber', 'addr:city': 'addr:city', 'website': 'website', 'toilets:access': 'toilets:access', 'toilets': 'toilets', 'shop': 'shop', 'name:id': 'name:id', 'name:en': 'name:en', 'brand:wikipedia': 'brand:wikipedia', 'air_conditioning': 'air_conditioning', 'brand:wikidata': 'brand:wikidata', 'brand': 'brand', 'operator:wikidata': 'operator:wikidata', 'operator:type': 'operator:type', 'healthcare': 'healthcare', 'tourism': 'tourism', 'layer': 'layer', 'kota': 'kota', 'Kelurahan': 'Kelurahan', 'Kecamatan': 'Kecamatan', 'government': 'government', 'military_service': 'military_service', 'man_made': 'man_made', 'industrial': 'industrial', 'denomination': 'denomination', 'military': 'military', 'grades': 'grades', 'education': 'education', 'school:type_idn': 'school:type_idn', 'sport': 'sport', 'office': 'office', 'addr:full': 'addr:full', 'landuse': 'landuse', 'townhall:type': 'townhall:type', 'operator': 'operator', 'designation': 'designation', 'religion': 'religion', 'building:walls': 'building:walls', 'building:structure': 'building:structure', 'building:roof': 'building:roof', 'building:levels': 'building:levels', 'building': 'building', 'amenity': 'amenity', 'ref:ID:kemendagri': 'ref:ID:kemendagri', 'ref:ID:bps': 'ref:ID:bps', 'postal_code': 'postal_code', 'leisure': 'leisure', 'garden:type': 'garden:type', 'access': 'access', 'ref:kemendagri': 'ref:kemendagri', 'official_name': 'official_name', 'name:ar': 'name:ar', 'boundary': 'boundary', 'admin_level': 'admin_level', 'wikipedia': 'wikipedia', 'wikidata': 'wikidata', 'type': 'type', 'source:name:oc': 'source:name:oc', 'place': 'place', 'old_name:ja': 'old_name:ja', 'old_name': 'old_name', 'name:zh': 'name:zh', 'name:pl': 'name:pl', 'name:oc': 'name:oc', 'name:nl': 'name:nl', 'name:kn': 'name:kn', 'name:ja': 'name:ja', 'name:hi': 'name:hi', 'name:fr': 'name:fr', 'name:es': 'name:es', 'name:cs': 'name:cs', 'name': 'name', 'alt_name:fr': 'alt_name:fr', 'alt_name:cs': 'alt_name:cs', });
lyr_AreaLuar_10.set('fieldAliases', {'fid': 'fid', });
lyr_BatasRW_11.set('fieldAliases', {'fid': 'fid', 'RW': 'RW', });
lyr_BatasDesa_12.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasKecamatan_13.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_BatasKabupaten_14.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_BatasProvinsi_15.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_TitikPentingDesa_16.set('fieldAliases', {'fid': 'fid', 'Foto': 'Foto', 'Nama': 'Nama', });
lyr_PenggunaanLahan_5.set('fieldImages', {'fid': 'TextEdit', 'Lahan': 'TextEdit', });
lyr_JalanKecil_6.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'school:type_idn': '', 'service': '', 'covered': '', 'bridge': '', 'motor_vehicle': '', 'tower:type': '', 'tower:construction': '', 'operator': '', 'man_made': '', 'communication:mobile_phone': '', 'barrier': '', 'voltage': '', 'power': '', 'frequency': '', 'cables': '', 'bicycle': '', 'motorcycle': '', 'motorcar': '', 'access': '', 'layer': '', 'width': '', 'smoothness': '', 'lanes': '', 'waterway': '', 'name:etymology:wikipedia': '', 'name:etymology:wikidata': '', 'name': '', 'alt_name': '', 'surface': '', 'oneway': '', 'highway': '', 'mooring': '', 'boundary': '', 'admin_level': '', 'natural': '', });
lyr_JalanLokal_7.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'school:type_idn': '', 'service': '', 'covered': '', 'bridge': '', 'motor_vehicle': '', 'tower:type': '', 'tower:construction': '', 'operator': '', 'man_made': '', 'communication:mobile_phone': '', 'barrier': '', 'voltage': '', 'power': '', 'frequency': '', 'cables': '', 'bicycle': '', 'motorcycle': '', 'motorcar': '', 'access': '', 'layer': '', 'width': '', 'smoothness': '', 'lanes': '', 'waterway': '', 'name:etymology:wikipedia': '', 'name:etymology:wikidata': '', 'name': '', 'alt_name': '', 'surface': '', 'oneway': '', 'highway': '', 'mooring': '', 'boundary': '', 'admin_level': '', 'natural': '', });
lyr_JalanRayaPrimer_8.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'school:type_idn': '', 'service': '', 'covered': '', 'bridge': '', 'motor_vehicle': '', 'tower:type': '', 'tower:construction': '', 'operator': '', 'man_made': '', 'communication:mobile_phone': '', 'barrier': '', 'voltage': '', 'power': '', 'frequency': '', 'cables': '', 'bicycle': '', 'motorcycle': '', 'motorcar': '', 'access': '', 'layer': '', 'width': '', 'smoothness': '', 'lanes': '', 'waterway': '', 'name:etymology:wikipedia': '', 'name:etymology:wikidata': '', 'name': '', 'alt_name': '', 'surface': '', 'oneway': '', 'highway': '', 'mooring': '', 'boundary': '', 'admin_level': '', 'natural': '', });
lyr_Bangunan_9.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'depot': '', 'information': '', 'branch': '', 'water': '', 'natural': '', 'intermittent': '', 'residential': '', 'social_facility': '', 'addr:street': '', 'addr:postcode': '', 'addr:housenumber': '', 'addr:city': '', 'website': '', 'toilets:access': '', 'toilets': '', 'shop': '', 'name:id': '', 'name:en': '', 'brand:wikipedia': '', 'air_conditioning': '', 'brand:wikidata': '', 'brand': '', 'operator:wikidata': '', 'operator:type': '', 'healthcare': '', 'tourism': '', 'layer': '', 'kota': '', 'Kelurahan': '', 'Kecamatan': '', 'government': '', 'military_service': '', 'man_made': '', 'industrial': '', 'denomination': '', 'military': '', 'grades': '', 'education': '', 'school:type_idn': '', 'sport': '', 'office': '', 'addr:full': '', 'landuse': '', 'townhall:type': '', 'operator': '', 'designation': '', 'religion': '', 'building:walls': '', 'building:structure': '', 'building:roof': '', 'building:levels': '', 'building': '', 'amenity': '', 'ref:ID:kemendagri': '', 'ref:ID:bps': '', 'postal_code': '', 'leisure': '', 'garden:type': '', 'access': '', 'ref:kemendagri': '', 'official_name': '', 'name:ar': '', 'boundary': '', 'admin_level': '', 'wikipedia': '', 'wikidata': '', 'type': '', 'source:name:oc': '', 'place': '', 'old_name:ja': '', 'old_name': '', 'name:zh': '', 'name:pl': '', 'name:oc': '', 'name:nl': '', 'name:kn': '', 'name:ja': '', 'name:hi': '', 'name:fr': '', 'name:es': '', 'name:cs': '', 'name': '', 'alt_name:fr': '', 'alt_name:cs': '', });
lyr_AreaLuar_10.set('fieldImages', {'fid': '', });
lyr_BatasRW_11.set('fieldImages', {'fid': '', 'RW': '', });
lyr_BatasDesa_12.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasKecamatan_13.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_BatasKabupaten_14.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_BatasProvinsi_15.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_TitikPentingDesa_16.set('fieldImages', {'fid': 'TextEdit', 'Foto': 'ExternalResource', 'Nama': 'TextEdit', });
lyr_PenggunaanLahan_5.set('fieldLabels', {'fid': 'hidden field', 'Lahan': 'inline label - visible with data', });
lyr_JalanKecil_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'school:type_idn': 'no label', 'service': 'no label', 'covered': 'no label', 'bridge': 'no label', 'motor_vehicle': 'no label', 'tower:type': 'no label', 'tower:construction': 'no label', 'operator': 'no label', 'man_made': 'no label', 'communication:mobile_phone': 'no label', 'barrier': 'no label', 'voltage': 'no label', 'power': 'no label', 'frequency': 'no label', 'cables': 'no label', 'bicycle': 'no label', 'motorcycle': 'no label', 'motorcar': 'no label', 'access': 'no label', 'layer': 'no label', 'width': 'no label', 'smoothness': 'no label', 'lanes': 'no label', 'waterway': 'no label', 'name:etymology:wikipedia': 'no label', 'name:etymology:wikidata': 'no label', 'name': 'no label', 'alt_name': 'no label', 'surface': 'no label', 'oneway': 'no label', 'highway': 'no label', 'mooring': 'no label', 'boundary': 'no label', 'admin_level': 'no label', 'natural': 'no label', });
lyr_JalanLokal_7.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'school:type_idn': 'no label', 'service': 'no label', 'covered': 'no label', 'bridge': 'no label', 'motor_vehicle': 'no label', 'tower:type': 'no label', 'tower:construction': 'no label', 'operator': 'no label', 'man_made': 'no label', 'communication:mobile_phone': 'no label', 'barrier': 'no label', 'voltage': 'no label', 'power': 'no label', 'frequency': 'no label', 'cables': 'no label', 'bicycle': 'no label', 'motorcycle': 'no label', 'motorcar': 'no label', 'access': 'no label', 'layer': 'no label', 'width': 'no label', 'smoothness': 'no label', 'lanes': 'no label', 'waterway': 'no label', 'name:etymology:wikipedia': 'no label', 'name:etymology:wikidata': 'no label', 'name': 'no label', 'alt_name': 'no label', 'surface': 'no label', 'oneway': 'no label', 'highway': 'no label', 'mooring': 'no label', 'boundary': 'no label', 'admin_level': 'no label', 'natural': 'no label', });
lyr_JalanRayaPrimer_8.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'school:type_idn': 'no label', 'service': 'no label', 'covered': 'no label', 'bridge': 'no label', 'motor_vehicle': 'no label', 'tower:type': 'no label', 'tower:construction': 'no label', 'operator': 'no label', 'man_made': 'no label', 'communication:mobile_phone': 'no label', 'barrier': 'no label', 'voltage': 'no label', 'power': 'no label', 'frequency': 'no label', 'cables': 'no label', 'bicycle': 'no label', 'motorcycle': 'no label', 'motorcar': 'no label', 'access': 'no label', 'layer': 'no label', 'width': 'no label', 'smoothness': 'no label', 'lanes': 'no label', 'waterway': 'no label', 'name:etymology:wikipedia': 'no label', 'name:etymology:wikidata': 'no label', 'name': 'no label', 'alt_name': 'no label', 'surface': 'no label', 'oneway': 'no label', 'highway': 'no label', 'mooring': 'no label', 'boundary': 'no label', 'admin_level': 'no label', 'natural': 'no label', });
lyr_Bangunan_9.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'depot': 'no label', 'information': 'no label', 'branch': 'no label', 'water': 'no label', 'natural': 'no label', 'intermittent': 'no label', 'residential': 'no label', 'social_facility': 'no label', 'addr:street': 'no label', 'addr:postcode': 'no label', 'addr:housenumber': 'no label', 'addr:city': 'no label', 'website': 'no label', 'toilets:access': 'no label', 'toilets': 'no label', 'shop': 'no label', 'name:id': 'no label', 'name:en': 'no label', 'brand:wikipedia': 'no label', 'air_conditioning': 'no label', 'brand:wikidata': 'no label', 'brand': 'no label', 'operator:wikidata': 'no label', 'operator:type': 'no label', 'healthcare': 'no label', 'tourism': 'no label', 'layer': 'no label', 'kota': 'no label', 'Kelurahan': 'no label', 'Kecamatan': 'no label', 'government': 'no label', 'military_service': 'no label', 'man_made': 'no label', 'industrial': 'no label', 'denomination': 'no label', 'military': 'no label', 'grades': 'no label', 'education': 'no label', 'school:type_idn': 'no label', 'sport': 'no label', 'office': 'no label', 'addr:full': 'no label', 'landuse': 'no label', 'townhall:type': 'no label', 'operator': 'no label', 'designation': 'no label', 'religion': 'no label', 'building:walls': 'no label', 'building:structure': 'no label', 'building:roof': 'no label', 'building:levels': 'no label', 'building': 'no label', 'amenity': 'no label', 'ref:ID:kemendagri': 'no label', 'ref:ID:bps': 'no label', 'postal_code': 'no label', 'leisure': 'no label', 'garden:type': 'no label', 'access': 'no label', 'ref:kemendagri': 'no label', 'official_name': 'no label', 'name:ar': 'no label', 'boundary': 'no label', 'admin_level': 'no label', 'wikipedia': 'no label', 'wikidata': 'no label', 'type': 'no label', 'source:name:oc': 'no label', 'place': 'no label', 'old_name:ja': 'no label', 'old_name': 'no label', 'name:zh': 'no label', 'name:pl': 'no label', 'name:oc': 'no label', 'name:nl': 'no label', 'name:kn': 'no label', 'name:ja': 'no label', 'name:hi': 'no label', 'name:fr': 'no label', 'name:es': 'no label', 'name:cs': 'no label', 'name': 'no label', 'alt_name:fr': 'no label', 'alt_name:cs': 'no label', });
lyr_AreaLuar_10.set('fieldLabels', {'fid': 'no label', });
lyr_BatasRW_11.set('fieldLabels', {'fid': 'hidden field', 'RW': 'inline label - visible with data', });
lyr_BatasDesa_12.set('fieldLabels', {'fid': 'hidden field', 'NAMOBJ': 'hidden field', 'METADATA': 'hidden field', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'UUPP': 'hidden field', });
lyr_BatasKecamatan_13.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_BatasKabupaten_14.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_BatasProvinsi_15.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_TitikPentingDesa_16.set('fieldLabels', {'fid': 'hidden field', 'Foto': 'inline label - visible with data', 'Nama': 'inline label - visible with data', });
lyr_TitikPentingDesa_16.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});