# CorporativosPeru

Repositorio Para tener trazabilidad de los cambios en su parte corporativa

## Rama empleadas

main=> codigo produccion

dev => codigo en cambios para produccion

## Clonar Proyecto

    git clone https://github.com/Andresxss2/corporativo_comf_old.git

### Desarrollo

    git pull dev
    git checkout dev

### Produccion

    git pull main
    git checkout main

#### Pasos "pipeLine" => se genera esto con el fin de no afectar produccion en caso de error,copia todo en el siguite codigo en cosola para realizar el paso de la carpeta dist a la carpeta que usa el servidor

    cd /var/www/html/
    sudo rm -r corporativo.smartfitcolombia.com.BK
    mkdir corporativo.smartfitcolombia.com.BK
    cp -v /var/www/html/corporativo.smartfitcolombia.com/* /var/www/html/corporativo.smartfitcolombia.com.BK
    sudo rm -r corporativo.smartfitcolombia.com
    mkdir corporativo.smartfitcolombia.com
    cp -vr /var/www/html/repositorio_corporativo/corporativo_comf_old/* /var/www/html/corporativo.smartfitcolombia.com
    -
