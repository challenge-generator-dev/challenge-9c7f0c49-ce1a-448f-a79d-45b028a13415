Infraestructura de órdenes

Alcance

Esta configuración aprovisiona en AWS los recursos de persistencia y acceso que necesita la API de órdenes:

- Una tabla DynamoDB con id como clave de partición.
- Un índice global secundario con entityType como clave de partición y createdAt como clave de ordenamiento. El listado se resuelve con Query, sin operaciones Scan.
- Facturación bajo demanda mediante PAY_PER_REQUEST.
- Cifrado en reposo y recuperación a un punto en el tiempo habilitados por defecto.
- Protección contra eliminación configurable según el ambiente.
- Un rol IAM asumible por el servicio de ejecución y una política limitada a las operaciones de datos utilizadas por la API sobre la tabla y su índice.

No se crean usuarios IAM, claves de acceso ni secretos. La API debe obtener sus credenciales del rol asignado a Lambda, ECS, EKS o del mecanismo de identidad del entorno donde se ejecute.

Estructura

  infra/
    main.tf                         Composición de los módulos
    variables.tf                    Contrato de configuración de la raíz
    outputs.tf                      Valores publicados para la aplicación
    versions.tf                     Versiones de Terraform y del proveedor
    providers.tf                    Configuración del proveedor AWS
    terraform.tfvars.example        Plantilla sin secretos
    environments/
      dev/
        terraform.tfvars            Valores del ambiente de desarrollo
    modules/
      dynamodb-orders/              Tabla, índice, cifrado y recuperación
      orders-api-iam/               Rol, política y asociación de permisos

Los módulos se comunican mediante valores: la raíz entrega a IAM el ARN de la tabla producido por el módulo DynamoDB. No se reconstruyen ARN ni se duplican nombres dentro de las políticas.

Requisitos

- Terraform 1.9 o superior dentro de la línea 1.x.
- AWS provider 5.100.0, fijado por la configuración del proyecto.
- Credenciales AWS disponibles mediante variables de entorno, perfil local o identidad de la carga de trabajo.
- Permisos para crear y consultar los recursos DynamoDB e IAM declarados.
- Un estado de Terraform protegido. Aunque esta configuración no recibe secretos, el archivo de estado puede contener metadatos sensibles y no debe publicarse.

Uso

Desde el directorio infra:

  terraform init
  terraform fmt -check -recursive
  terraform validate

Para preparar un archivo local de valores:

  cp terraform.tfvars.example terraform.tfvars

Edita terraform.tfvars con nombres que no colisionen con otros ambientes. Después revisa el plan antes de aplicar cambios:

  terraform plan

También puede utilizarse directamente el archivo del ambiente incluido:

  terraform plan -var-file=environments/dev/terraform.tfvars

Solo después de revisar los recursos que serán creados, modificados o destruidos:

  terraform apply -var-file=environments/dev/terraform.tfvars

En producción se recomienda deletion_protection_enabled = true y un estado remoto con bloqueo y control de acceso. La destrucción de un ambiente se realiza con terraform destroy únicamente después de verificar que la tabla puede eliminarse y que existe una copia de recuperación cuando sea necesaria.

DynamoDB Local y AWS

Esta configuración crea recursos en el servicio AWS. No inicia DynamoDB Local ni sustituye su endpoint por uno local.

Para desarrollo sin costo de AWS, la aplicación puede apuntar a DynamoDB Local mediante la configuración de endpoint de su adaptador. Ese entorno es independiente de Terraform: la tabla y el índice deben crearse localmente con un mecanismo de desarrollo, y los permisos IAM de AWS no se aplican dentro del emulador. El mismo código de acceso a datos debe poder cambiar entre ambos destinos sin modificar la lógica de las órdenes.

Decisión de consistencia

Las lecturas por identificador que deban observar inmediatamente una escritura reciente pueden usar ConsistentRead = true. Esta opción ofrece mayor frescura, pero consume el doble de capacidad de lectura que una lectura eventualmente consistente y debe reservarse para los casos que realmente la necesitan.

El listado mediante el índice global secundario utiliza consistencia eventual: DynamoDB no admite lecturas fuertemente consistentes sobre un GSI. Esta limitación reduce la complejidad de la solución y mantiene el costo de las consultas de listado bajo control, a cambio de que una orden recién modificada pueda tardar un instante en reflejarse. Para una experiencia de lectura de la propia escritura, la interfaz puede conservar temporalmente la respuesta de la mutación y consultar después el detalle por id cuando necesite una vista fresca.

Resultados

Al finalizar, terraform output muestra los valores publicados por la composición raíz. Entre ellos se encuentran la identidad de la tabla, su nombre y ARN, el nombre del índice y los datos del rol que debe utilizar la API, de acuerdo con las declaraciones de outputs.tf.

Para inspeccionarlos:

  terraform output
  terraform output -json

Esos valores deben trasladarse a la configuración del adaptador de persistencia y al mecanismo de despliegue de la API. No se deben copiar ARN manualmente dentro del código ni incrustar credenciales en las variables de Terraform.