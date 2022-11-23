<template>
  <div >

    <label class="display">display- Cargar archivo</label>
    <h1>Título en H1</h1>
    <h2>Título en H2</h2>
    <h3>Título en H3</h3>
    Texto normal<br>
    Texto en negrita <b>Texto en negrita</b><br>

  <table>
    <thead>
        <tr>
            <th>Título</th>
            <th>Descripción</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Título</td>
            <td>Descripción</td>
        </tr>
    </tbody>

  </table>
<label class="cta">CTA Base</label>
<label class="cta-small">CTA Small</label><br>
<label ><b>label bold</b></label><br>
<label >label</label><br>
<input type="checkbox" id="example"/>
<label for="example" class="toggle">
  <!--div class="slider"></div-->
</label>
</div>
</template>

<script>


export default {
  name: "ExampleCss",

};
</script>

<style lang="scss" scoped>
label{
    position: static;
  
    
    /* label regular */
    
    font-family: Ubuntu;
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 16px;
    /* identical to box height, or 133% */
    
    
    /* content/09 */
    
    color: #263238;
    
    
    /* Inside auto layout */
    
    flex: none;
    order: 0;
    flex-grow: 0;
    margin: 0px 0px;
}
label b{

    position: static;
    width: 87px;
    height: 16px;
    left: 0px;
    top: 0px;
    
    /* label bold */
    
    font-family: Ubuntu;
    font-style: normal;
    font-weight: bold;
    font-size: 12px;
    line-height: 16px;
    /* identical to box height, or 133% */
    
    
    /* content/09 */
    
    color: #263238;
    
    
    /* Inside auto layout */
    
    flex: none;
    order: 0;
    flex-grow: 0;
    margin: 0px 0px;
}

</style>
