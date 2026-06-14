sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/akshay/listreportnw/test/integration/pages/ProductsList",
	"com/akshay/listreportnw/test/integration/pages/ProductsObjectPage"
], function (JourneyRunner, ProductsList, ProductsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/akshay/listreportnw') + '/test/flp.html#app-preview',
        pages: {
			onTheProductsList: ProductsList,
			onTheProductsObjectPage: ProductsObjectPage
        },
        async: true
    });

    return runner;
});

