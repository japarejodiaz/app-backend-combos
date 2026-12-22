import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
  Version,
  Header,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

import { CreateQrAccessUseCase } from '../../../application/qr-access/use-cases/create-qr-access.use-case';

import { CreateQrAccessResponseDto } from './dto/create-qr-access-response.dto';

// Utiliza las rutas reales de estos componentes
// según tu estructura actual.
import { JwtAuthGuard } from '../../../infrastructure/security/guards/jwt-auth.guard';

import { CurrentUser } from '../../../shared/decorators/current-user.decorator';

@ApiTags('QR Access')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('combo-sales')
export class QrAccessController {
  constructor(private readonly createQrAccessUseCase: CreateQrAccessUseCase) {}

  @Post(':id/qr-access')
  @Version('1')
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
}
