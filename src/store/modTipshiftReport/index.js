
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
    tieneNovedad: false,
    buscadorNovedad: '',
  },
  getters: {
    getAllSelected: (state) => (selected) => {
        return state.tipshift.find(row => row.selected === selected)
      },
    getAll: (state) =>{
        return state.tipshift;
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
      },
    // Cambiar el estado del registro
    setToggleSelectRow: (state, tipshift) => {
        let row = {};
        // Deseleccionar todos
        if(!tipshift.selected){
            state.selectAll = false;
        }else{
            // Seleccionar todos
            let row_selected = null;
            row_selected = state.tipshift.find(row => row.selected == false);
            if(row_selected == null){
                state.selectAll = true;
            }
        }
        row = state.tipshift.find(row => row.id === tipshift.id);

        row.selected = tipshift.selected;
      },

    setToggleSelectNovedad:(state, novedad) => {
        state.tieneNovedad = novedad;
    },

    setbuscadorNovedad:(state, buscadorNovedad) => {
        state.buscadorNovedad = buscadorNovedad;
    },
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
        let response = await ApiPermisos.getTipshift(data);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
            //Orden Acendente
            let datatable = [];
            for(let i=0; i<response.data.data.length; i++){
                datatable.push({
                "id": response.data.data[i].id,
                "nombre": response.data.data[i].core_employee.name,
                "cargo_id": (response.data.data[i].core_employee.position == null)? null :response.data.data[i].core_employee.position.id,
                "cargo": (response.data.data[i].core_employee.position == null)? 'No se encontró el cargo' :response.data.data[i].core_employee.position.name,
                "tiene_novedad": response.data.data[i].tiene_novedad,
                "is_direct": response.data.data[i].is_direct,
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
    
  },
}