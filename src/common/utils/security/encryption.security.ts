import crypto from 'node:crypto'
import { ENC_SECRET_KEY, IV_LENGTH } from '../../../config/config'
import { BadRequestException } from '../../exceptions/domain.exception'


const algorithm = 'aes-256-cbc'
export const generateEncryption = async (plainText:string):Promise<string> => {
    const iv = crypto.randomBytes(IV_LENGTH) 

    const cipherIv = crypto.createCipheriv(algorithm,ENC_SECRET_KEY,iv)

    let ciphertext = cipherIv.update(plainText,"utf-8",'hex')

    ciphertext += cipherIv.final('hex')

    return `${iv.toString('hex')}:${ciphertext}`
}  

export const generateDecryption = async (ciphertext:string):Promise<string>  => {
    const [iv,encryptedData] = ciphertext.split(':') || [] as string[]
    if (!iv || !encryptedData) {
        throw new BadRequestException('invalid encryption parts')
    }
    const ivBinary = Buffer.from(iv,'hex')
    let decipherIV = crypto.createDecipheriv(algorithm,ENC_SECRET_KEY,ivBinary)
    let plainText = decipherIV.update(encryptedData,'hex','utf-8')
    plainText+=decipherIV.final('utf-8')
    return plainText 

}