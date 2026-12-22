import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
  Version,
  Header,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiForbiddenResponse,
} from '@nestjs/swagger';

import { CreateQrAccessUseCase } from '../../../application/qr-access/use-cases/create-qr-access.use-case'
import { RevokeQrAccessUseCase } from '../../../application/qr-access/use-cases/revoke-qr-access.use-case';
import { CreateQrAccessResponseDto } from './dto/create-qr-access-response.dto';



// Utiliza las rutas reales de estos componentes
// según tu estructura actual.
import { JwtAuthGuard } from '../../../infrastructure/security/guards/jwt-auth.guard';
import { RolesGuard } from '../../../infrastructure/security/guards/roles.guard';
import { CurrentUser } from '../../../shared/decorators/current-user.decorator';
import { Roles } from '../../../shared/decorators/roles.decorator';
import { UserRole } from '../../../domain/user/enums/user-role.enum';

@ApiTags('QR Access')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('combo-sales')
export class QrAccessController {
  constructor(
    private readonly createQrAccessUseCase: CreateQrAccessUseCase,
    private readonly revokeQrAccessUseCase: RevokeQrAccessUseCase,
  ) {}

  @Post(':id/qr-access')
  @Version('1')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.OWNER, UserRole.MANAGER)
  @ApiBearerAuth()
  @Header('Cache-Control', 'no-store')
  @ApiOperation({
    summary: 'Generar o regenerar acceso QR de una venta',
  })
  @ApiParam({
    name: 'id',
    format: 'uuid',
  })
  @ApiCreatedResponse({
    type: CreateQrAccessResponseDto,
  })
  async create(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: any,
  ): Promise<CreateQrAccessResponseDto> {
    return this.createQrAccessUseCase.execute(currentUser.companyId, id);
  }

  @Delete(':id/qr-access')
  @Version('1')
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN, UserRole.OWNER, UserRole.MANAGER)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Revocar acceso QR de una venta',
  })
  @ApiParam({
    name: 'id',
    description: 'Identificador de la venta',
    format: 'uuid',
  })
  @ApiNoContentResponse({
    description: 'Acceso QR revocado correctamente',
  })
  @ApiNotFoundResponse({
    description: 'Venta o acceso QR no encontrado',
  })
  @ApiForbiddenResponse({
    description: 'Usuario sin permisos',
  })
  async revoke(
    @Param('id', ParseUUIDPipe)
    id: string,

    @CurrentUser()
    currentUser: any,
  ): Promise<void> {
    await this.revokeQrAccessUseCase.execute(currentUser.companyId, id);
  }
}
