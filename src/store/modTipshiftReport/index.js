import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    categories: [],
    tipshift: [],
    loading: false,
    selectAll: false, // select-all - deselect-all
    novedades: [],
    filterTipshift:{
      query:''
    },
    listAutocompleteNovedad: [],
    tieneNovedad: true,
    buscadorNovedad: '',
    algunSeleccionado: true, // False => ninguno, true => alguno
  },
  getters: {
    getAllSelected: (state) => (selected) => {
        let turnos = [];
        turnos = state.tipshift.filter(row => row.selected === selected)
        turnos = turnos.map(function(turno){
            return {
                position_id: turno.core_role_id,
                is_direct: turno.is_direct,
                core_employee_id: turno.core_employee_id
            }
        });
        return turnos;
      },
    getAllNovedades: (state) => (data) =>{
        return state.novedades.map(function(novedad){
            return {
                type: data.type,
                description:data.description,
                core_employee_id:novedad.id,
                core_role_id:novedad.core_role.id
            }
        },data);
      },
    getAll: (state) =>{
        return state.tipshift;
      },

    filteredTipshift (state){
      let tipshift = state.tipshift;
      if(state.filterTipshift.query.length > 0){
        return tipshift.filter(function(item){
          let nombre = item.nombre.toLowerCase().includes(state.filterTipshift.query.toLowerCase())
          let cargo = item.cargo.toLowerCase().includes(state.filterTipshift.query.toLowerCase())
          if(nombre || cargo){
            return true;
          }
          return false;
        });
      }
      return tipshift;
    }

  },


  mutations: {
    setTipshift: (state, tipshift) => {
      state.tipshift = [];
      state.tipshift = tipshift;
    },
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    setSelectAll: (state, selectAll) => {
        // Recorrer cada registro
        state.tipshift = state.tipshift.map(function(row){
            row.selected = selectAll;
            return row;
        });
        state.selectAll = '';
        state.selectAll = selectAll;
        state.algunSeleccionado = !selectAll;
      },
    // Cambiar el estado del registro
    setToggleSelectRow: (state, tipshift) => {
        let row = {};
        let row_selected = null;
        // Deseleccionar todos
        if(!tipshift.selected){
            state.selectAll = false;
        }else{
            // Seleccionar todos
            row_selected = state.tipshift.find(row => row.selected == false);
            if(row_selected == null){
                state.selectAll = true;
            }
        }
        row = state.tipshift.find(row => row.id === tipshift.id);
        row.selected = tipshift.selected;

        // validar si todos estan deseleccionados
        row_selected = state.tipshift.find(row => row.selected == true);
        if(row_selected == null){
            state.algunSeleccionado = true;
        }else{
            state.algunSeleccionado = false;
        }
      },

    // Setear el estado de la novedad
    setToggleSelectNovedad:(state, novedad) => {
        state.tieneNovedad = novedad;
    },

    // Setear el buscador de la novedad
    setbuscadorNovedad:(state, buscadorNovedad) => {
        state.buscadorNovedad = buscadorNovedad;
    },

    // Setear el buscador de la novedad
    setAutocompleteNovedad:(state, novedades) => {
        state.listAutocompleteNovedad = novedades;
    },

    // Setear el listado del autocomplete
    setPushNovedad:(state, novedad) => {
        state.novedades.push(novedad);
    },

    // Setear el listado del autocomplete
    setNovedad:(state, novedades) => {
        state.novedades = novedades;
    },
    // Eliminar un dato de la lista
    setDeleteRegistroNovedad:(state,id) =>{
        state.novedades = state.novedades.filter(novedad => novedad.id != id);
    },

    SET_QUERY(state, query){
      state.filterTipshift.query = query;
    }
  },


  actions: {    
    // Guarda los reportes de turnos
    actSaveTipshift: async ({
      commit
    }, data) => {
      commit('setLoading', true);
      let response = await ApiPermisos.saveRightPetition(data);
      commit('setLoading', false);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },  

    //Trae listado de las personas
    actGetTipshift: async ({
      commit
    }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getTipshift(data.id, data.fecha, data.editar);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
            // data
            let datos;
            if(data.editar){
              // editar
              datos = response.data;
            }else{
              // crear
              datos = response.data.data;
            }
            //Orden Acendente
            let datatable = [];
            for(let i=0; i<datos.length; i++){
              // formatear cadenas
                let nombre = datos[i].core_employee.name, 
                cargo = datos[i].core_employee.position.name;

                nombre = nombre.toString();
                cargo = cargo.toString();

                nombre = nombre.toLowerCase();
                cargo = cargo.toLowerCase();

                nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1)
                cargo = cargo.charAt(0).toUpperCase() + cargo.slice(1)

                datatable.push({
                "id": datos[i].id,
                "nombre": nombre,
                "core_role_id": (datos[i].core_employee.core_role.id == null)? null :datos[i].core_employee.core_role.id,
                "cargo_id": (datos[i].core_employee.position == null)? null :datos[i].core_employee.position.id,
                "cargo": (datos[i].core_employee.position == null)? 'No se encontró el cargo' : cargo,
                "tiene_novedad": datos[i].tiene_novedad,
                "is_direct": datos[i].is_direct,
                "pro_point_sale_id": datos[i].pro_point_sale_id,
                "core_employee_id":datos[i].core_employees_id,
                "selected": false
                });
            } 
          commit('setTipshift', datatable);
        }
        return true;
    },

    //Selecciona o delesecciona el contenido del datatable
    actGetSelectAll: async ({
        commit
    }, data) => {
        commit('setLoading', true);
        commit('setLoading', false);
        commit('setSelectAll', data);

        return true;
    },

    // Seleccionar un row
    actSelectRow: async ({
        commit
    }, data) => {
        commit('setLoading', true);
        commit('setLoading', false);
        commit('setToggleSelectRow', data);

        return true;
    },

    // Toggle checked 
    actCheckedNovedad: async ({
        commit
    }, data) => {
        commit('setLoading', true);
        commit('setLoading', false);
        commit('setToggleSelectNovedad', data);

        return true;
    },

    // Mostrar cambios en el buscador
    actSetBuscardorNovedad: async ({
        commit
    }, data) => {
        commit('setLoading', true);
        commit('setLoading', false);
        commit('setbuscadorNovedad', data);
        return true;
    },


    // Autocomplete novedades
    actGetNovedades: async ({
        commit
      }, data) => {
          commit('setLoading', true);
          let response = await ApiPermisos.getAutocompleteNovedades(data);
          if (response.error) {
              return response.error;
          }
          else{
            commit('setLoading', false);
            commit('setAutocompleteNovedad', (response != null)? response.data.data : null);
          }
          return true;
      },

    // Setear la tabla de novedades
    actSetTableNovedades: async ({
        commit
      }, data) => {
            commit('setLoading', true);
            commit('setLoading', false);
            commit('setNovedad', data);
            return true;          
      },
    
    // Agregar un item a la tabla
    actPushTableNovedades: async ({
        commit
      }, data) => {
            commit('setLoading', true);
            commit('setLoading', false);
            commit('setPushNovedad', data);
            return true;          
      },
    
    // Elimina un registro de novedad
    actEliminarRegistroNovedad: async ({commit},data)=>{
        commit('setLoading', true);
        commit('setLoading', false);
        commit('setDeleteRegistroNovedad', data);
        return true;  
    },

    actSaveTurnosNovedades: async ({
        commit
    }, data) => {
        try{
            commit('setLoading', true); 
            let response = ApiPermisos.saveNovedades(data);
            commit('setLoading', false);
            return response;
        }catch(error){
            console.log(error)
        }
    },

    capitalize: async ({
        commit
    }, value) => {
        commit('setLoading', true); 
        if (!value) return ''
        value = value.toString();
        value = value.toLowerCase();
        commit('setLoading', false);
        return value.charAt(0).toUpperCase() + value.slice(1)
    },

    actSetFilterTipshift: async ({commit},value) => {
        commit('setLoading', true); 
        commit('SET_QUERY',value);
        commit('setLoading', false);        
    }

    
  },
}