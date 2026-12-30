
;(function ( $, window, document, undefined ) {

    var pluginName = 'beercss',
        _search = '^body.waxed-beer',
        _api = [],
        defaults = {
            propertyName: "value"
        },
        inited = false
        ;




    function isSameOrigin(url) {
      try {
        return new URL(url || '', document.baseURI).origin === window.location.origin;
      } catch (e) {
        return false;
      }
    }

    function changeTopUrl(url) {
        var replace = true;
        const target = new URL(url, window.location.href).href;

        try {
            if (window.top === window.self) {
                replace ? window.location.replace(target) : (window.location.href = target);
                return true;
            }
            replace ? window.top.location.replace(target) : (window.top.location.href = target);
            return true;
        } catch (err) {
            return false;
        }
    }



    function Instance(pluggable,element,dd){
      var that = this;
      this.pluggable = pluggable;
      this.element = element;
      this.o = element;
      this.t = 'beercss';
      this.dd = dd;
      this.name = '';
      this.cfg = {
      };

      this.invalidate = function(RECORD){

      },

      this.setRecord = function(RECORD){
        if (typeof that.dd.name == 'undefined') return;
        var rec = that.pluggable.getvar(that.dd.name, RECORD);
        if (!rec || typeof rec != 'object') { return; };

        //console.log(rec);
        if (rec.config && typeof rec.config == 'object') {
          if (typeof rec.config.theme == 'string') {
            setTimeout(function(){
              //console.log('THEME', rec.theme);
              window.ui("theme", rec.config.theme);
            },1);
          };
          if (typeof rec.config.mode == 'string') {
            setTimeout(function(){
              //console.log('setting mode');
              window.ui("mode", rec.config.mode);
            },1);
          };
        };
        if (typeof rec.changeTopUrl == 'string') {
          var url = rec.changeTopUrl;
          if (isSameOrigin(url)) changeTopUrl(url);
        };
      },


      this.free = function() {

      },

      this.init=function() {

        var w = $(this.element).data(pluginName);
        if (typeof w != 'undefined') return;

        //console.log('BEEEER', that.dd.name);
        //ui("theme", '#00ff00');
        //setTimeout(function(){ui("mode", 'light');},1000);

        $(this.element).data(pluginName, 'yes');

        inited = true;
      },
      this._init_();
    }

    $.waxxx(pluginName, _search, Instance, _api);


})( jQuery, window, document );
/*--*/
//# sourceURL: /js/jam/boilerplate/plugin.js
