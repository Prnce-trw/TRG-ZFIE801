sap.ui.define([
    "zcommon/zui5utility/utility/GeneralUtility"
], function(GeneralUtility) {
    'use strict';

    return {
        /**
         * Generated event handler.
         *
         * @param oContext the context of the page on which the event was fired. `undefined` for list report page.
         * @param aSelectedContexts the selected contexts of the table rows.
         */
        PrintAPDocument: function(oContext, aSelectedContexts) {
            var aContexts = this._controller.extensionAPI.getSelectedContexts();
            if (!aContexts || aContexts.length == 0) return;

            var oBody = {
                Dummy: '',
                _Item: []
            };

            aContexts.forEach((oContext, iIndex) => {
                let oData = oContext.getObject();
                oBody._Item.push({

                    CompanyCode : oData.CompanyCode,
                    FiscalYear : oData.FiscalYear,
                    AccountingDocument: oData.AccountingDocument
                });
            });

            this._controller.getView().setBusy(true);

            GeneralUtility.postODataV4('/sap/opu/odata4/sap/zsb_fie801_journalentry/srvd/sap/zsd_fie801_journalentry/0001/ZC_FIE801_JOURNALENTRY/com.sap.gateway.srvd.zsd_fie801_journalentry.v0001.PrintAPDocument',
                this._controller.getView().getModel().getHttpHeaders()["X-CSRF-Token"],
                oBody,
                function (oData, sStatus, oResponse) {

                    this._controller.getView().setBusy(false);
                    if (GeneralUtility.displaySapMessage(oResponse) && oData._Item && oData._Item.length > 0) {
                        var aPdfBase64 = [];
                        oData._Item.forEach(function (oItem) {
                            aPdfBase64.push(oItem.PdfBase64);
                        });
                        if (aPdfBase64.length > 0) {
                            GeneralUtility.mergePdfs(aPdfBase64).then(function (sMergedPdfBase64) {
                                GeneralUtility.openPDFViwerFromBase64(sMergedPdfBase64);
                            });

                        }
                    }
                    this._controller.extensionAPI.refresh();

                }.bind(this),
                function (oData) {
                    GeneralUtility.displayODataErrorMessage(oData);
                    this._controller.getView().setBusy(false);
                }.bind(this));
        },

        PrintJEDocument: function(oContext, aSelectedContexts) {
            var aContexts = this._controller.extensionAPI.getSelectedContexts();
            if (!aContexts || aContexts.length == 0) return;

            var oBody = {
                Dummy: '',
                _Item: []
            };

            aContexts.forEach((oContext, iIndex) => {
                let oData = oContext.getObject();
                oBody._Item.push({

                    CompanyCode : oData.CompanyCode,
                    FiscalYear : oData.FiscalYear,
                    AccountingDocument: oData.AccountingDocument
                });
            });

            this._controller.getView().setBusy(true);

            GeneralUtility.postODataV4('/sap/opu/odata4/sap/zsb_fie801_journalentry/srvd/sap/zsd_fie801_journalentry/0001/ZC_FIE801_JOURNALENTRY/com.sap.gateway.srvd.zsd_fie801_journalentry.v0001.PrintJEDocument',
                this._controller.getView().getModel().getHttpHeaders()["X-CSRF-Token"],
                oBody,
                function (oData, sStatus, oResponse) {

                    this._controller.getView().setBusy(false);
                    if (GeneralUtility.displaySapMessage(oResponse) && oData._Item && oData._Item.length > 0) {
                        var aPdfBase64 = [];
                        oData._Item.forEach(function (oItem) {
                            aPdfBase64.push(oItem.PdfBase64);
                        });
                        if (aPdfBase64.length > 0) {
                            GeneralUtility.mergePdfs(aPdfBase64).then(function (sMergedPdfBase64) {
                                GeneralUtility.openPDFViwerFromBase64(sMergedPdfBase64);
                            });

                        }
                    }
                    this._controller.extensionAPI.refresh();

                }.bind(this),
                function (oData) {
                    GeneralUtility.displayODataErrorMessage(oData);
                    this._controller.getView().setBusy(false);
                }.bind(this));
        }
    };
});
