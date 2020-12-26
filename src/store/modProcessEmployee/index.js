import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    process: {
      id: 0, // 0 or 1
      status: 1, // 1, 2, 3, 4, 5
      summons: null, //0 or null
      record: null,  // 0 or null1
      penalty: null,  // 1 or null
      penaltyRecord: null,  // 0 or null
      resource: null,  // 0 or null
      resourceResponse: null,// 0 or null
    },
    report: {
      date_knowledge:"",
    },
    employee: {
      core_employee: {
        society: {
          name: ""
        }
      },
      proce_citations:[]
    },
  },
  getters: {

  },
  mutations: {
    setEmployee: (state, employee) => {
      for (let index = 0; index < employee.proce_citations.length; index++) {

        employee.proce_citations[index]['day'] = 'date';
        employee.proce_citations[index]['hour'] = 'hour';
      }
      state.employee = employee;
    },
    setReport: (state, report) => {
      state.report = report;
    },
  },
  actions: {
    actGetEmployee: ({
      commit,
    }, id) => {
      ApiPermisos.getProceEmployee(id).then((response) => {
        commit('setEmployee', response.data);
      })
    },
    actGetReport: ({
      commit,
    }, id) => {
      ApiPermisos.getReport(id).then((response) => {
        commit('setReport', response.data);
      })
    },
    actAddCitation: ({
      commit,
    }, data) => {
      ApiPermisos.addReportEmployeeCitation(data).then((response) => {
        commit('setEmployee', response.data);
      })
    },
  },
}