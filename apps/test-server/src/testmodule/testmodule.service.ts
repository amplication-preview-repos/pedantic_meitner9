import { Injectable } from "@nestjs/common";
import { InfoInputDto } from "../testModule/InfoInputDto";
import { InfoOutputDto } from "../testModule/InfoOutputDto";

@Injectable()
export class TestModuleService {
  constructor() {}
  async Info(args: InfoInputDto): Promise<InfoOutputDto> {
    throw new Error("Not implemented");
  }
}
