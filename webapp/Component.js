sap.ui.define(
    [
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
    //"sap/ui/model/resource/ResourceModel"
], (UIComponent, JSONModel) => {
    "use strict";

    //our component must extend UIComponent
    return UIComponent.extend("ui5.walkthrough.Component", {
        metadata:{
            //The metadata section defines a reference to the root view
            //now instead of displaying the root view directly in the index.js
            //the component manages display of app view

            interfaces: ["sap.ui.core.IAsyncContentCreation"],
            manifest:"json"
        },

            //replacing root view pty by manifest.json props
            
            /** 
            "rootView": {
                "viewName": "ui5.walkthrough.view.App",
                "type": "XML",
                "id": "app"
            }
                */

        


        //init is called when the component is initialized

        init(){

            //inherit from parent
            //Run the normal UIComponent startup logic, but using my component instance (this)
            UIComponent.prototype.init.apply(this, arguments);

            //copied from controller.js
            const oData = {
                        recipient : {
                            name1 : "World"
                        }
                    };

                    const oModel = new JSONModel(oData);
                    this.setModel(oModel);

                    //i18n model
                    /** 
                    const i18nmodel = new ResourceModel({
                        bundleName : "ui5.walkthrough.i18n.i18n"
                    });
                    this.setModel(i18nmodel, "i18n");
                    */

        }
    });
});