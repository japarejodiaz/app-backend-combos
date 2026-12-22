import { Controller, Get, Header, Param, Version } from '@nestjs/common';

import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiNotFoundResponse,
} from '@nestjs/swagger';

import { GetPublicConsumptionUseCase } from '../../../application/qr-access/use-cases/get-public-consumption.use-case';

import { PublicConsumptionResponseDto } from './dto/public-consumption-response.dto';

@ApiTags('Public QR')
@Controller('public/qr')
export class PublicQrController {
  constructor(
    private readonly getPublicConsumptionUseCase: GetPublicConsumptionUseCase,
  ) {}

  @Get(':token')
  @Version('1')
  @Header('Cache-Control', 'no-store')
  @Header('Referrer-Policy', 'no-referrer')
  @Header('X-Content-Type-Options', 'nosniff')
  @ApiOperation({
    summary: 'Consultar consumo mediante token QR',
  })
  @ApiParam({
    name: 'token',
    description: 'Token público del código QR',
    type: String,
  })
  @ApiOkResponse({
    type: PublicConsumptionResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Acceso QR no disponible',
  })
  async getConsumption(
    @Param('token') token: string,
  ): Promise<PublicConsumptionResponseDto> {
    return this.getPublicConsumptionUseCase.execute(token);
  }
}
