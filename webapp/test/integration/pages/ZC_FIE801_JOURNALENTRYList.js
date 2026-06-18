sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'ztrgdev.zfie801',
            componentId: 'ZC_FIE801_JOURNALENTRYList',
            contextPath: '/ZC_FIE801_JOURNALENTRY'
        },
        CustomPageDefinitions
    );
});