sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ztrgdev/zfie801/test/integration/pages/ZC_FIE801_JOURNALENTRYList",
	"ztrgdev/zfie801/test/integration/pages/ZC_FIE801_JOURNALENTRYObjectPage"
], function (JourneyRunner, ZC_FIE801_JOURNALENTRYList, ZC_FIE801_JOURNALENTRYObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ztrgdev/zfie801') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_FIE801_JOURNALENTRYList: ZC_FIE801_JOURNALENTRYList,
			onTheZC_FIE801_JOURNALENTRYObjectPage: ZC_FIE801_JOURNALENTRYObjectPage
        },
        async: true
    });

    return runner;
});

