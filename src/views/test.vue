<template>
    <div>
        <div class="row">
            <div class="col-xs-12">
                Selected Users:
                {{ selected_rows.map(function(row){
                    return row.user.first_name + ' ' + row.user.last_name;
                }).join(', ') }}
            </div>
        </div>

        <div class="row">
            <div id="table" class="col-xs-12 table-responsive">
                
                <datatable :columns="columns" :data="rows" :filter-by="filter">
                    <template scope="{ row, columns }">
                        <!--tr :class="{info: selected_rows.indexOf(row) !== -1}" @click="selectRow(row)"-->
                        <tr @click="selectRow(row)">
        <template>
            <datatable-cell v-for="(column, j) in columns" :key="j" :column="column" :row="row"></datatable-cell>
        </template>
                        </tr>
                    </template>
                </datatable>

            </div>
        </div>

        <div class="row">
            <div class="col-xs-12 form-inline">
                <datatable-pager v-model="page" type="abbreviated" :per-page="per_page"></datatable-pager>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "test",
    data() {
        return {
            filter: '',
            columns: [
                { label: 'ID', field: 'id', align: 'center', filterable: false },
                { label: 'Username', field: 'user.username' },
                { label: 'First Name', field: 'user.username' },
                { label: 'Last Name', field: 'user.last_name' },
                { label: 'Email', field: 'user.email', align: 'right', sortable: false },
                { label: 'Address', representedAs: function (row) {
                        return row.address + ', ' + row.city + ', ' + row.state;
                    }, align: 'right', sortable: false
                }
            ],
            rows: [
                {                    
                    id: "0001",                    
                    user: {
                    username: "nnnn",
                    first_name: "neron",
                    last_name: "plus",
                    email: "mnt@plus",
                    },
                    address: "calle falsa",
                    city: "123",
                    state: "NT",
                },
            ],
            page: 1,
            per_page: 10,
            selected_rows: []
        };
    },
    methods: {
        selectRow(row){
            alert(row)
            if(this.selected_rows.indexOf(row) !== -1){
                let index = this.selected_rows.indexOf(row);
                this.selected_rows.splice(index, 1);

                return;
            }
            this.selected_rows.push(row);
        }
    },
};
</script>