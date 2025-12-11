//Controller names are capitalized, A controller is essentially a class that UI5 will instantiate.
//Controllers carry the same name as the related view (if there is a 1:1 relationship)

//Event handlers are prefixed with on

//Controller names always end with *.controller.js

//dependency injection
//Use sap.ui.define for controllers and all other JavaScript modules to define a global namespace. 
//With the namespace, the object can be addressed throughout the application.

sap.ui.define(
    ["sap/ui/core/mvc/Controller"
        //, "sap/m/MessageToast"
        //imported from Component

        //"sap/ui/model/json/JSONModel",
        //"sap/ui/model/resource/ResourceModel"
        
    ],
    (Controller) => {

        "use strict";
// We define the app controller in its own file by extending the UI5-provided sap/ui/core/mvc/Controller.
// We are creating a subclass of the base Controller class (which is a std template).
// App.controller is a customized version of it
        return Controller.extend("ui5.walkthrough.controller.App",
            {

                //copied to Component.js

                /** 
                onInit(){
                    const oData = {
                        recipient : {
                            name1 : "World"
                        }
                    };

                    const oModel = new JSONModel(oData);
                    this.getView().setModel(oModel);

                    //i18n model
                    const i18nmodel = new ResourceModel({
                        bundleName : "ui5.walkthrough.i18n.i18n"
                    });
                    this.getView().setModel(i18nmodel, "i18n");
                },

                */

                //copied to HelloPanel.controller.js
                /** 
                onShowHello() {

                    //read msg from i18n model
                    const oBundle = this.getView().getModel("i18n").getResourceBundle();
                    const sRecipient = this.getView().getModel().getProperty("/recipient/name1");
                    const sMsg = oBundle.getText("helloMsg", [sRecipient]);
                    
                    //alert("Hello World!");
                    MessageToast.show("Hello World!");
                }
                    */
            }
        );
    }
);