import { BlockEntity } from 'src/core/entities';
import { ListedResponseModel } from 'src/core/model/listed-response.model';

export class ListedBlocksModel extends ListedResponseModel<BlockEntity> {
  constructor(private readonly _list: BlockEntity[]) {
    super();
  }

  public get list(): BlockEntity[] {
    return this._list;
  }
}
