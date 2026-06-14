export type UserProps = {
  name: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export class User {
  private _id: string;
  private props: UserProps;

  constructor(props: UserProps, id?: string) {
    this._id = id ?? crypto.randomUUID();

    this.props = {
      ...props,
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt ?? new Date(),
    };
  }

  get id(): string {
    return this._id;
  }
  get name(): string {
    if (this.props.name.trim().length < 3) throw new Error('Nome muito curto.');
    return this.props.name;
  }
  get email(): string {
    return this.props.email;
  }
  get password(): string {
    return this.props.password;
  }
  get createdAt(): Date {
    return this.props.createdAt!;
  }
  get updatedAt(): Date {
    return this.props.updatedAt!;
  }
  set name(name: string) {
    this.props.name = name;
    this.props.updatedAt = new Date();
  }
  set email(email: string) {
    this.props.email = email;
    this.props.updatedAt = new Date();
  }
  set password(password: string) {
    this.props.password = password;
    this.props.updatedAt = new Date();
  }
}
