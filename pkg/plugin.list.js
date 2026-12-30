
;(function ( $, window, document, undefined ) {

    var pluginName = 'beer-list',
        _search = '.waxed-beer-list',
        _api = [],
        defaults = {
            propertyName: "value"
        },
        inited = false
        ;

    function Instance(pluggable,element,dd){
      var that = this;
      this.pluggable = pluggable;
      this.element = element;
      this.o = element;
      this.t = pluginName;
      this.dd = dd;
      this.name = '';
      this.cfg = {
      };

      this.invalidate = function(RECORD){

      },

      this.setRecord = function(RECORD){
        if (typeof that.dd.name == 'undefined') return;
        var rec = that.pluggable.getvar(that.dd.name, RECORD);

      },

      this.free = function() {

      },

      this.init=function() {

        $(that.element).find('a.fill').each(function(i,a){
           a.scrollIntoView({block: "center", inline: "nearest", container:"nearest"});
        });

      },
      this._init_();
    }

    $.waxxx(pluginName, _search, Instance, _api);


})( jQuery, window, document );
/*--*/
//# sourceURL: /js/jam/boilerplate/plugin.js
