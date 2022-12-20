<template>
    <div class="col-12 p-2 mx-auto mt-5">
        <div class="col-6 p-0 d-flex align-items-center mt-5">
            <h2 class="m-0"> 
                <strong> 
                    {{ title }}
                </strong>
            </h2>
        </div>
        <h3 class="mt-1" style="color:color: #78909C;">📍{{ currentUserLocation }} </h3>
    </div>
</template>

<script>
    export default {
        name: 'HeaderV2',
        props: {
            title: String
        }
    }
</script>