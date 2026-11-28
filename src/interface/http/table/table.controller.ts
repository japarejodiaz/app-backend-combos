import {
  Body,
  Controller,
  Post,
  Get,
  Patch,
  Param,
  UseGuards,
  Version,
} from '@nestjs/common';

import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';

import { CreateTableUseCase }
  from '../../../application/table/use-cases/create-table.use-case';
import { GetTablesUseCase }
  from '../../../application/table/use-cases/get-tables.use-case';
import { GetTableByIdUseCase }
  from '../../../application/table/use-cases/get-table-by-id.use-case';
import { GetTableByCodeUseCase }
  from '../../../application/table/use-cases/get-table-by-code.use-case';
import { UpdateTableUseCase }
  from '../../../application/table/use-cases/update-table.use-case';
import { ActivateTableUseCase }
  from '../../../application/table/use-cases/activate-table.use-case';
import { DeactivateTableUseCase }
  from '../../../application/table/use-cases/deactivate-table.use-case';
import { GetOpenOrderByTableUseCase }
  from '../../../application/combos-sale/use-cases/get-open-order-by-table.use-case';

import { CreateTableDto }
  from '../../../application/table/dto/create-table.dto';
import { UpdateTableDto }
  from '../../../application/table/dto/update-table.dto';

import { TableResponseDto }
  from './dto/table-response.dto';

import { ErrorResponseDto }
  from '../../../shared/dto/error-response.dto';
import { OrderResponseDto }
  from '../order/dto/order-response.dto';

import { JwtAuthGuard }
  from '../../../infrastructure/security/guards/jwt-auth.guard';

import { RolesGuard }
  from '../../../infrastructure/security/guards/roles.guard';

import { Roles }
  from '../../../shared/decorators/roles.decorator';

import { CurrentUser }
  from '../../../shared/decorators/current-user.decorator';

import { UserRole }
  from '../../../domain/user/enums/user-role.enum';

  @ApiTags('Tables')
  @Controller('tables')
  export class TableController {

    constructor(
      private readonly createTableUseCase:
      CreateTableUseCase,
      private readonly getTablesUseCase:
      GetTablesUseCase,
      private readonly getTableByIdUseCase:
      GetTableByIdUseCase,
      private readonly getTableByCodeUseCase:
      GetTableByCodeUseCase,
      private readonly updateTableUseCase:
      UpdateTableUseCase,
      private readonly activateTableUseCase:
      ActivateTableUseCase,
      private readonly deactivateTableUseCase:
      DeactivateTableUseCase,
      private readonly getOpenOrderByTableUseCase:
      GetOpenOrderByTableUseCase,

    ) {}

    @Post()
    @Version('1')

    @UseGuards(
      JwtAuthGuard,
      RolesGuard,
    )

    @Roles(
      UserRole.SUPER_ADMIN,
      UserRole.OWNER,
      UserRole.MANAGER,
    )

    @ApiBearerAuth()

    @ApiOperation({
      summary: 'Crear mesa',
    })

    @ApiCreatedResponse({
      description: 'Mesa creada',
      type: TableResponseDto,
    })

    @ApiBadRequestResponse({
      type: ErrorResponseDto,
    })

    @ApiConflictResponse({
      description:
        'Código de mesa duplicado',
      type: ErrorResponseDto,
    })

    @ApiForbiddenResponse({
      type: ErrorResponseDto,
    })

    @ApiUnauthorizedResponse({
      type: ErrorResponseDto,
    })

    @ApiInternalServerErrorResponse({
      type: ErrorResponseDto,
    })

    create(

      @CurrentUser()
      currentUser: any,

      @Body()
      dto: CreateTableDto,

    ) {

      return this.createTableUseCase.execute(
        currentUser,
        dto,
      );

    }

    @Get()
    @Version('1')

    @UseGuards(
      JwtAuthGuard,
      RolesGuard,
    )

    @Roles(
      UserRole.SUPER_ADMIN,
      UserRole.OWNER,
      UserRole.MANAGER,
      UserRole.CASHIER,
      UserRole.WAITER,
    )

    @ApiBearerAuth()

    @ApiOperation({
      summary: 'Listar mesas',
    })

    @ApiOkResponse({
      type: TableResponseDto,
      isArray: true,
    })

    findAll(

      @CurrentUser()
      currentUser: any,

    ) {

      return this.getTablesUseCase.execute(
        currentUser,
      );

    }

    @Get('code/:code')
    @Version('1')

    @UseGuards(
      JwtAuthGuard,
      RolesGuard,
    )

    @Roles(
      UserRole.SUPER_ADMIN,
      UserRole.OWNER,
      UserRole.MANAGER,
      UserRole.CASHIER,
      UserRole.WAITER,
    )

    @ApiBearerAuth()

    @ApiOperation({
      summary: 'Consultar mesa por código',
    })

    @ApiOkResponse({
      type: TableResponseDto,
    })

    @ApiNotFoundResponse({
      type: ErrorResponseDto,
    })

    findByCode(

      @CurrentUser()
      currentUser: any,

      @Param('code')
      code: string,

    ) {

      return this.getTableByCodeUseCase.execute(
        currentUser,
        code,
      );

    }


    @Get(':id')
    @Version('1')

    @UseGuards(
      JwtAuthGuard,
      RolesGuard,
    )

    @Roles(
      UserRole.SUPER_ADMIN,
      UserRole.OWNER,
      UserRole.MANAGER,
      UserRole.CASHIER,
      UserRole.WAITER,
    )

    @ApiBearerAuth()

    @ApiOperation({
      summary: 'Consultar mesa',
    })

    @ApiOkResponse({
      type: TableResponseDto,
    })

    @ApiNotFoundResponse({
      type: ErrorResponseDto,
    })

    findOne(

      @CurrentUser()
      currentUser: any,

      @Param('id')
      id: string,

    ) {

      return this.getTableByIdUseCase.execute(
        currentUser,
        id,
      );

    }

    @Patch(':id')
    @Version('1')

    @UseGuards(
      JwtAuthGuard,
      RolesGuard,
    )

    @Roles(
      UserRole.SUPER_ADMIN,
      UserRole.OWNER,
      UserRole.MANAGER,
    )

    @ApiBearerAuth()

    @ApiOperation({
      summary: 'Actualizar mesa',
    })

    @ApiOkResponse({
      description: 'Mesa actualizada',
      type: TableResponseDto,
    })

    @ApiBadRequestResponse({
      type: ErrorResponseDto,
    })

    @ApiConflictResponse({
      description:
        'Código de mesa duplicado',
      type: ErrorResponseDto,
    })

    @ApiForbiddenResponse({
      type: ErrorResponseDto,
    })

    @ApiUnauthorizedResponse({
      type: ErrorResponseDto,
    })

    @ApiNotFoundResponse({
      type: ErrorResponseDto,
    })

    update(

      @CurrentUser()
      currentUser: any,

      @Param('id')
      id: string,

      @Body()
      dto: UpdateTableDto,

    ) {

      return this.updateTableUseCase.execute(
        currentUser,
        id,
        dto,
      );

    }

    /**
     * Desactiva una mesa por su ID.
     * @param currentUser
     * @param id
     */

  @Patch(':id/deactivate')
  @Version('1')

  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )

  @Roles(
    UserRole.SUPER_ADMIN,
    UserRole.OWNER,
    UserRole.MANAGER,
  )

  @ApiBearerAuth()

  @ApiOperation({
    summary: 'Desactivar mesa',
  })

  @ApiOkResponse({
    description: 'Mesa desactivada',
    type: TableResponseDto,
  })

  @ApiNotFoundResponse({
    type: ErrorResponseDto,
  })

  deactivate(

    @CurrentUser()
    currentUser: any,

    @Param('id')
    id: string,

  ) {

      return this.deactivateTableUseCase.execute(
        currentUser,
        id,
      );

    }

    @Patch(':id/activate')
    @Version('1')

    @UseGuards(
      JwtAuthGuard,
      RolesGuard,
    )

    @Roles(
      UserRole.SUPER_ADMIN,
      UserRole.OWNER,
      UserRole.MANAGER,
    )

    @ApiBearerAuth()

    @ApiOperation({
      summary: 'Activar mesa',
    })

    @ApiOkResponse({
      description: 'Mesa activada',
      type: TableResponseDto,
    })

    @ApiNotFoundResponse({
      type: ErrorResponseDto,
    })

    activate(

      @CurrentUser()
      currentUser: any,

      @Param('id')
      id: string,

    ) {

      return this.activateTableUseCase.execute(
        currentUser,
        id,
      );

    }

    /**
     * Obtiene la comanda abierta de una mesa por su ID.
     * @param currentUser
     * @param tableId
     */

    @Get(':id/order')
    @Version('1')

    @UseGuards(
      JwtAuthGuard,
      RolesGuard,
    )

    @Roles(
      UserRole.SUPER_ADMIN,
      UserRole.OWNER,
      UserRole.MANAGER,
      UserRole.CASHIER,
      UserRole.WAITER,
    )

    @ApiBearerAuth()

    @ApiOperation({
      summary:
        'Obtener comanda abierta de la mesa',
    })

    @ApiOkResponse({
      type: OrderResponseDto,
    })

    @ApiNotFoundResponse({
      type: ErrorResponseDto,
    })

    getOpenOrder(

      @CurrentUser()
      currentUser: any,

      @Param('id')
      tableId: string,

    ) {

      return this.getOpenOrderByTableUseCase.execute(
        currentUser,
        tableId,
      );

    }


}