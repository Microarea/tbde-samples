# TbwClientMfeTemplate

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.2.4.

## Prerequisites

This document assumes you are already familiar Angular framework. 
Consult [Angular docs](https://angular.dev/overview) if necessary.
Importantly, current implementation is [module-based](https://angular.dev/guide/ngmodules/overview).

## Guidelines for Mago customization

This project allows you to customize the Frontent of your MagoWeb application.
Currently, it allows you to create and customize controls and add new pages.
Below you will find the recipes for each of the supported customizations.

## Custom controls

You can create custom controls and customize the existing ones.

### Customize an existing control

To customize an existing control such as `tb-text`, you can create a directive and apply it to the control using TBJSON + `webcontrols.xml`.
1. Create a directive. Use the `CustomDirective` template.
2. Inside `webcontrols.xml` of the application you are customizing, add a new `WebControl` entry:
    ```
    <WebControl controlClass="CustomControl" ...>
      ...
      <addOnAttribute>custom</addOnAttribute>
      ...
    </WebControl>
    ```
3. Open the TBJSON containing the control you want to customize and apply the newly created controlClass to that control:
    ```
    {
        ...
        "controlClass": "CustomControl"
        ...
    }
    ```
4. If everything is done correctly, your customized control will be used next time the document is loaded.

### Create a new control

Creating a new control is similar to customizing an existing one:
1. Create a component extending `ControlComponent`, use `CustomText` as a template
2. Inside `webcontrols.xml` of the application you are customizing, add a new `WebControl` entry:
    ```
    <WebControl controlClass="CustomControl" control="custom-text" ...>
      ...
    </WebControl>
    ```
3. Open the TBJSON for the document you want to customize and add the control:
    ```
    {
        ...
        "controlClass": "CustomControl"
        ...
    }
    ```
4. If everything is done correctly, your new control will be used next time the document is loaded.

## Custom pages

It is possible to create a custom page, similar to *TBFS Explorer* or *Security*. Importantly, such pages __do not come from a TBJSON__ and __do not interact with documents__. To do so:
1. Create a component extending `DynamicComponent`, use `CustomPage` as a template.
2. Declare a route in `app.routes.ts` which points to your custom page.
3. Update the `*.menu` file of the application where you want to add your custom page. The entry to be added should be of the following shape (replace `tbw-client-mfe-template` with the name of your MFE and `custom-page` with the path of your route):
```
<Function isComponent="true" icon="tb-importpdf" customizable="true">
	<Title localizable="true">Custom Page</Title>
    <Object>tbw-client-mfe-template/custom-page</Object>
</Function>
```
4. If everything is done correctly, your custom page will be opened when clicking this menu item.